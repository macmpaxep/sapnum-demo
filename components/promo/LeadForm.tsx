"use client";

import { useEffect, useState } from "react";
import { AdviceLink } from "@/components/promo/OrderLink";
import PopupLink from "@/components/promo/PopupLink";
import PrivacyText from "@/components/PrivacyText";
import type { Lang } from "@/lib/lang";
import { track } from "@/lib/pixel";

const text = {
  ru: {
    title: "Оставьте заявку",
    lead: "Мы сами напишем вам в WhatsApp или позвоним и поможем оформить размещение.",
    titleReview: "Один совет бесплатно",
    leadReview: "Основатель холдинга Özgerim ответит вам в WhatsApp одним советом. Платить не нужно.",
    question: "Что хотите решить? (необязательно)",
    sendReview: "Получить бесплатный совет",
    privacy: "Как мы используем ваши данные",
    waShort: "Или написать в WhatsApp",
    name: "Как к вам обращаться?",
    phone: "Номер телефона",
    send: "Отправить заявку",
    sending: "Отправляем…",
    consentReview: "Нажимая кнопку, вы соглашаетесь на обработку имени, телефона и вашего вопроса, чтобы мы связались с вами по заявке.",
    consent: "Нажимая кнопку, вы соглашаетесь на обработку имени и телефона, чтобы мы связались с вами по заявке.",
    done: "Заявка отправлена",
    doneText: "Спасибо! Мы свяжемся с вами по указанному номеру.",
    wa: "Написать в WhatsApp",
    waText: (n: string, p: string) => `Здравствуйте! Хочу узнать про размещение на SAPNUM. Меня зовут ${n}, телефон ${p}`,
    waReview: (n: string, p: string) => `Здравствуйте! Хочу узнать про личный разбор бизнеса. Меня зовут ${n}, телефон ${p}`,
    errors: {
      name: "Напишите, как к вам обращаться.",
      phone: "Проверьте номер телефона.",
      limit: "Слишком много заявок подряд. Попробуйте через 10 минут или напишите нам в WhatsApp.",
      send: "Заявка не отправилась. Напишите нам в WhatsApp, ваши данные уже будут в сообщении.",
    },
  },
  kk: {
    title: "Өтінім қалдырыңыз",
    lead: "Сізге WhatsApp-та өзіміз жазамыз немесе қоңырау шаламыз және орналастыруды рәсімдеуге көмектесеміз.",
    titleReview: "Бір кеңес тегін",
    leadReview: "Özgerim холдингінің негізін қалаушы WhatsApp-та бір кеңес береді. Төлеудің қажеті жоқ.",
    question: "Нені шешкіңіз келеді? (міндетті емес)",
    sendReview: "Тегін кеңес алу",
    privacy: "Деректеріңізді қалай қолданамыз",
    waShort: "Немесе WhatsApp-қа жазу",
    name: "Сізге қалай жүгінейік?",
    phone: "Телефон нөмірі",
    send: "Өтінім жіберу",
    sending: "Жіберіп жатырмыз…",
    consentReview: "Батырманы басу арқылы өтінім бойынша хабарласуымыз үшін атыңызды, телефоныңызды және сұрағыңызды өңдеуге келісім бересіз.",
    consent: "Батырманы басу арқылы өтінім бойынша хабарласуымыз үшін атыңыз бен телефоныңызды өңдеуге келісім бересіз.",
    done: "Өтінім жіберілді",
    doneText: "Рақмет! Көрсетілген нөмір бойынша сізге хабарласамыз.",
    wa: "WhatsApp-қа жазу",
    waText: (n: string, p: string) => `Сәлеметсіз бе! SAPNUM-да орналастыру туралы білгім келеді. Атым ${n}, телефоным ${p}`,
    waReview: (n: string, p: string) => `Сәлеметсіз бе! Бизнесті жеке талдау туралы білгім келеді. Атым ${n}, телефоным ${p}`,
    errors: {
      name: "Сізге қалай жүгінетінімізді жазыңыз.",
      phone: "Телефон нөмірін тексеріңіз.",
      limit: "Өтінім тым көп жіберілді. 10 минуттан кейін қайталаңыз немесе WhatsApp-қа жазыңыз.",
      send: "Өтінім жіберілмеді. WhatsApp-қа жазыңыз, деректеріңіз хабарламада дайын тұрады.",
    },
  },
};
type ErrorCode = keyof (typeof text)["ru"]["errors"];

// Заявку принимает ozgerim.com и пересылает владельцу в Telegram. Здесь она не хранится.
const LEAD_API = "https://ozgerim.com/api/lead";

// Метка объявления (utm_content) нужна, чтобы в заявке было видно, откуда пришёл человек.
// Помним её до закрытия вкладки: при смене языка ссылка теряет метки.
function session(key: string, value?: string | null) {
  try {
    if (value) sessionStorage.setItem(key, value);
    return sessionStorage.getItem(key) ?? "";
  } catch {
    return value ?? "";
  }
}

export default function LeadForm({ lang, review, place }: { lang: Lang; review?: boolean; place: "hero" | "top" | "bottom" }) {
  const t = text[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<ErrorCode | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [question, setQuestion] = useState("");
  useEffect(() => {
    session("sn_ad", new URLSearchParams(window.location.search).get("utm_content"));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const website = new FormData(e.currentTarget).get("website");
    if (name.trim().length < 2) return setError("name");
    if (phone.replace(/\D/g, "").length < 10) return setError("phone");
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch(LEAD_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, question, website, lang, place, site: "sapnum", ad: session("sn_ad") }),
      });
      if (!res.ok) {
        const code = ((await res.json().catch(() => null)) as { error?: string } | null)?.error;
        setError(code && code in t.errors ? (code as ErrorCode) : "send");
        setStatus("idle");
        return;
      }
      // Одно событие на посещение: вторая заявка того же человека не должна считаться новым лидом.
      if (!website && !session("sn_lead")) {
        session("sn_lead", "1");
        track("Lead", { content_name: review ? "Заявка на разбор sapnum.com/consult" : "Заявка на размещение sapnum.com/promo", language: lang, content_category: place });
      }
      setStatus("done");
    } catch {
      setError("send");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-lg border border-line bg-panel p-6">
        <h3 className="text-lg font-semibold">{t.done}</h3>
        <p className="mt-2 text-sm text-paper/75">{t.doneText}</p>
      </div>
    );
  }

  const input = "mt-1.5 block w-full border px-4 py-3 text-base";
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-line bg-panel p-6">
      <h2 className="text-lg font-semibold">{review ? t.titleReview : t.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-paper/75">{review ? t.leadReview : t.lead}</p>
      <label className="mt-5 block text-sm">
        {t.name}
        <input name="name" type="text" autoComplete="given-name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} className={input} />
      </label>
      <label className="mt-4 block text-sm">
        {t.phone}
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={error === "phone"} className={input} />
      </label>
      {review ? (
        <label className="mt-4 block text-sm">
          {t.question}
          <textarea name="question" rows={2} maxLength={500} value={question} onChange={(e) => setQuestion(e.target.value)} className={input} />
        </label>
      ) : null}
      {/* ловушка для ботов: людям не видна */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === "sending"} className={`mt-5 w-full rounded-lg border border-gain px-6 py-3.5 text-base font-semibold transition-colors disabled:opacity-60 ${place === "hero" ? "bg-gain text-ink hover:opacity-90" : "text-gain hover:bg-gain hover:text-ink"}`}>
        {status === "sending" ? t.sending : review ? t.sendReview : t.send}
      </button>
      <div role="alert">
        {error ? (
          <p className="mt-3 text-sm text-signal">
            {t.errors[error]}{" "}
            {error === "send" || error === "limit" ? (
              <a
                className="underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
                href={`https://wa.me/77753928056?text=${encodeURIComponent((review ? t.waReview : t.waText)(name.trim(), phone.trim()))}`}
              >
                {t.wa}
              </a>
            ) : null}
          </p>
        ) : null}
      </div>
      <div className="mt-4 text-xs leading-relaxed text-mute">
        {review ? t.consentReview : t.consent}{" "}
        <PopupLink lang={lang} href="/privacy" title={t.privacy} label={t.privacy} className="underline underline-offset-4">
          <div className="space-y-4 text-base leading-relaxed text-paper/90">
            <PrivacyText lang={lang} />
          </div>
        </PopupLink>
      </div>
      {place === "hero" ? (
        <AdviceLink lang={lang} className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-gain underline underline-offset-4">{t.waShort}</AdviceLink>
      ) : null}
    </form>
  );
}
