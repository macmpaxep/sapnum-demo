"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Lang } from "@/lib/lang";

const text = {
  ru: { close: "Закрыть", back: "Вернуться на страницу" },
  kk: { close: "Жабу", back: "Параққа оралу" },
};

// Ссылка, которая открывает содержимое окном поверх промо-страницы, чтобы покупатель с неё не уходил.
// Без JavaScript и при Ctrl/Cmd+нажатии это обычная ссылка на отдельную страницу.
export default function PopupLink({ lang, href, title, className, label, children }: { lang: Lang; href: string; title: string; className: string; label: React.ReactNode; children: React.ReactNode }) {
  const t = text[lang];
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  // Кнопка «Назад» на телефоне закрывает окно, а не страницу.
  useEffect(() => {
    const onPop = () => ref.current?.open && ref.current.close();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.documentElement.style.overflow = "";
    };
  }, []);

  function open(e: React.MouseEvent) {
    const d = ref.current;
    if (!d?.showModal || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpened(true);
    d.showModal();
    d.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    window.history.pushState({ ...window.history.state, popup: true }, "");
  }

  function onClose() {
    document.documentElement.style.overflow = "";
    setOpened(false);
    if (window.history.state?.popup) window.history.back();
  }

  const close = () => ref.current?.close();

  return (
    <>
      <a href={href} target="_blank" rel="noopener" aria-haspopup="dialog" className={className} onClick={open}>
        {label}
      </a>
      <dialog
        ref={ref}
        aria-labelledby={id}
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[88dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-lg border border-line bg-panel p-0 text-left text-paper backdrop:bg-black/70"
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-line bg-panel px-5 py-4 md:px-8">
          <h2 id={id} className="text-lg font-semibold leading-snug">{title}</h2>
          <button type="button" onClick={close} aria-label={t.close} className="-mr-2 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-2xl leading-none text-paper/75 hover:text-paper">×</button>
        </div>
        <div className="px-5 py-6 md:px-8">
          {opened ? children : null}
          <button type="button" onClick={close} className="mt-8 w-full rounded-lg border border-gain px-6 py-3.5 text-base font-semibold text-gain transition-colors hover:bg-gain hover:text-ink">{t.back}</button>
        </div>
      </dialog>
    </>
  );
}
