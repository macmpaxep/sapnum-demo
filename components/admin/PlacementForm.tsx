"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PlacementForm() {
  const [note, setNote] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setLink("");
    setCopied(false);
    const res = await fetch("/api/placements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) ?? {};
    setBusy(false);
    if (!res?.ok) return setError(data.error ?? "Не удалось создать ссылку");
    setLink(`${window.location.origin}/co/new?code=${data.code}`);
    setNote("");
    router.refresh();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setError("Скопируйте ссылку вручную");
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-3">
      <label className="block text-sm">
        Имя и телефон покупателя
        <input value={note} onChange={(e) => setNote(e.target.value)} required maxLength={200} className="mt-1 block w-full border px-3 py-2.5 text-base" />
      </label>
      <button disabled={busy || !note.trim()} className="w-full bg-neutral-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40 dark:bg-gain dark:text-ink">
        {busy ? "Создаём…" : "Оплата получена, создать ссылку"}
      </button>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {link && (
        <div className="rounded-lg border border-neutral-200 p-4 dark:border-line">
          <p className="break-all text-sm">{link}</p>
          <button type="button" onClick={copy} className="mt-3 border border-neutral-300 px-4 py-2 text-sm dark:border-line">
            {copied ? "Скопировано" : "Скопировать ссылку"}
          </button>
        </div>
      )}
    </form>
  );
}
