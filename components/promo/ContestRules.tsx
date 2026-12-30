"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/lang";

type Rule = { title: string; text: string };

// Текст правил живёт на ozgerim.com, здесь его копии нет: на двух сайтах правила всегда одинаковые.
const RULES_API = "https://ozgerim.com/api/rules";

const text = {
  ru: { loading: "Загружаем правила…", failed: "Правила не загрузились.", open: "Открыть их на ozgerim.com" },
  kk: { loading: "Ережелер жүктеліп жатыр…", failed: "Ережелер жүктелмеді.", open: "ozgerim.com сайтында ашу" },
};

export default function ContestRules({ lang, href }: { lang: Lang; href: string }) {
  const t = text[lang];
  const [rules, setRules] = useState<Rule[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const stop = new AbortController();
    const timer = setTimeout(() => setFailed(true), 8000);
    fetch(RULES_API, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((all: Record<Lang, Rule[]>) => (all[lang]?.length ? setRules(all[lang]) : setFailed(true)))
      .catch(() => !stop.signal.aborted && setFailed(true))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      stop.abort();
    };
  }, [lang]);

  if (!rules) {
    return (
      <p role="status" className="py-10 text-center text-sm text-paper/75">
        {failed ? <>{t.failed} <a href={href} target="_blank" rel="noopener" className="text-gain underline underline-offset-4">{t.open}</a></> : t.loading}
      </p>
    );
  }
  return (
    <div className="space-y-6">
      {rules.map((r) => (
        <section key={r.title}>
          <h3 className="font-semibold">{r.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-paper/75">{r.text}</p>
        </section>
      ))}
    </div>
  );
}
