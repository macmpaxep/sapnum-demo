"use client";

import { useState } from "react";
import type { Lang } from "@/lib/lang";
import { track } from "@/lib/pixel";

const text = {
  ru: {
    title: "Оставьте заявку",
    lead: "Мы сами напишем вам в WhatsApp или позвоним и поможем оформить размещение.",
    leadReview: "Мы сами напишем вам в WhatsApp или позвоним, поможем с оплатой и договоримся о времени разбора.",
    name: "Как к вам обращаться?",
    phone: "Номер телефона",
    send: "Отправить заявку",
    sending: "Отправляем…",
    consent: "Нажимая кнопку, вы соглашаетесь на обработку имени и телефона, чтобы мы связались с вами по заявке.",
    done: "Заявка отправлена",
    doneText: "Спасибо! Мы свяжемся с вами по указанному номеру.",
    wa: "Написать в WhatsApp",
    waText: (n: string, p: string) => `Здравствуйте! Хочу оставить заявку на размещение на SAPNUM за 15 000 ₸. Меня зовут ${n}, телефон ${p}`,
    waReview: (n: string, p: string) => `Здравствуйте! Хочу купить год на SAPNUM с личным разбором бизнеса за 15 000 ₸. Меня зовут ${n}, телефон ${p}`,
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
    leadReview: "Сізге WhatsApp-та өзіміз жазамыз немесе қоңырау шаламыз, төлеуге көмектесеміз және талдау уақытын келісеміз.",
    name: "Сізге қалай жүгінейік?",
    phone: "Телефон нөмірі",
    send: "Өтінім жіберу",
    sending: "Жіберіп жатырмыз…",
    consent: "Батырманы басу арқылы өтінім бойынша хабарласуымыз үшін атыңыз бен телефоныңызды өңдеуге келісім бересіз.",
    done: "Өтінім жіберілді",
    doneText: "Рақмет! Көрсетілген нөмір бойынша сізге хабарласамыз.",
    wa: "WhatsApp-қа жазу",
    waText: (n: string, p: string) => `Сәлеметсіз бе! SAPNUM-да 15 000 ₸-лік орналастыруға өтінім қалдырғым келеді. Атым ${n}, телефоным ${p}`,
    waReview: (n: string, p: string) => `Сәлеметсіз бе! 15 000 ₸-ге SAPNUM-да бір жылды бизнесімді жеке талдаумен бірге сатып алғым келеді. Атым ${n}, телефоным ${p}`,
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

export default function LeadForm({ lang, review, place }: { lang: Lang; review?: boolean; place: "top" | "bottom" }) {
  const t = text[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<ErrorCode | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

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
        body: JSON.stringify({ name, phone, website, lang, place, site: "sapnum" }),
      });
      if (!res.ok) {
        const code = ((await res.json().catch(() => null)) as { error?: string } | null)?.error;
        setError(code && code in t.errors ? (code as ErrorCode) : "send");
        setStatus("idle");
        return;
      }
      if (!website) track("Lead", { content_name: review ? "Заявка на разбор sapnum.com/consult" : "Заявка на размещение sapnum.com/promo", language: lang, content_category: place });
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
      <h3 className="text-lg font-semibold">{t.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-paper/75">{review ? t.leadReview : t.lead}</p>
      <label className="mt-5 block text-sm">
        {t.name}
        <input name="name" type="text" autoComplete="given-name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} className={input} />
      </label>
      <label className="mt-4 block text-sm">
        {t.phone}
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={error === "phone"} className={input} />
      </label>
      {/* ловушка для ботов: людям не видна */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-5 w-full rounded-lg border border-gain px-6 py-3.5 text-base font-semibold text-gain transition-colors hover:bg-gain hover:text-ink disabled:opacity-60">
        {status === "sending" ? t.sending : t.send}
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
      <p className="mt-4 text-xs leading-relaxed text-mute">{t.consent}</p>
    </form>
  );
}
