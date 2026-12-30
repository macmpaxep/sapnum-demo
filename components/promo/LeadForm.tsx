"use client";

import { useState } from "react";
import { track } from "@/lib/pixel";

const errors = {
  name: "Напишите, как к вам обращаться.",
  phone: "Проверьте номер телефона.",
  limit: "Слишком много заявок подряд. Попробуйте через 10 минут или напишите нам в WhatsApp.",
  send: "Заявка не отправилась. Напишите нам в WhatsApp, ваши данные уже будут в сообщении.",
};
type ErrorCode = keyof typeof errors;

// Заявку принимает ozgerim.com и пересылает владельцу в Telegram. Здесь она не хранится.
const LEAD_API = "https://ozgerim.com/api/lead";

export default function LeadForm({ place }: { place: "top" | "bottom" }) {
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
        body: JSON.stringify({ name, phone, website, lang: "ru", place, site: "sapnum" }),
      });
      if (!res.ok) {
        const code = ((await res.json().catch(() => null)) as { error?: string } | null)?.error;
        setError(code && code in errors ? (code as ErrorCode) : "send");
        setStatus("idle");
        return;
      }
      if (!website) track("Lead", { content_name: "Заявка на размещение sapnum.com/promo", content_category: place });
      setStatus("done");
    } catch {
      setError("send");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-lg border border-line bg-panel p-6">
        <h3 className="text-lg font-semibold">Заявка отправлена</h3>
        <p className="mt-2 text-sm text-paper/75">Спасибо! Мы свяжемся с вами по указанному номеру.</p>
      </div>
    );
  }

  const input = "mt-1.5 block w-full border px-4 py-3 text-base";
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-line bg-panel p-6">
      <h3 className="text-lg font-semibold">Оставьте заявку</h3>
      <p className="mt-2 text-sm leading-relaxed text-paper/75">Мы сами напишем вам в WhatsApp или позвоним и поможем оформить размещение.</p>
      <label className="mt-5 block text-sm">
        Как к вам обращаться?
        <input name="name" type="text" autoComplete="given-name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} className={input} />
      </label>
      <label className="mt-4 block text-sm">
        Номер телефона
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={error === "phone"} className={input} />
      </label>
      {/* ловушка для ботов: людям не видна */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-5 w-full rounded-lg border border-gain px-6 py-3.5 text-base font-semibold text-gain transition-colors hover:bg-gain hover:text-ink disabled:opacity-60">
        {status === "sending" ? "Отправляем…" : "Отправить заявку"}
      </button>
      <div role="alert">
        {error ? (
          <p className="mt-3 text-sm text-signal">
            {errors[error]}{" "}
            {error === "send" || error === "limit" ? (
              <a
                className="underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
                href={`https://wa.me/77753928056?text=${encodeURIComponent(`Здравствуйте! Хочу оставить заявку на размещение на SAPNUM за 15 000 ₸. Меня зовут ${name.trim()}, телефон ${phone.trim()}`)}`}
              >
                Написать в WhatsApp
              </a>
            ) : null}
          </p>
        ) : null}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-mute">Нажимая кнопку, вы соглашаетесь на обработку имени и телефона, чтобы мы связались с вами по заявке.</p>
    </form>
  );
}
