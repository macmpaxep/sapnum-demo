import type { Metadata } from "next";
import Link from "next/link";
import { DIRECTIONS, LESSONS } from "@/lib/academy";

export const metadata: Metadata = {
  title: "Академия",
  description: "Короткие уроки для предпринимателей: формулы, расчёты на цифрах и задания на своём бизнесе.",
};

export default function AcademyPage() {
  return (
    <div>
      <h1 className="text-lg font-semibold text-neutral-900 dark:text-paper">Академия</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Короткие уроки для предпринимателей: идея, расчёт на цифрах, типичная ошибка и задание на своём бизнесе.
      </p>

      <h2 className="mt-6 text-sm font-semibold text-neutral-900 dark:text-paper">Начните отсюда</h2>
      <div className="mt-2 divide-y divide-neutral-100 overflow-hidden rounded-lg border border-neutral-200 dark:divide-line dark:border-line">
        {LESSONS.map((l, i) => (
          <Link key={l.slug} href={`/academy/${l.slug}`} className="block px-4 py-3 hover:bg-neutral-50 dark:hover:bg-panel">
            <div className="text-sm font-medium text-neutral-900 dark:text-paper">
              {i + 1}. {l.title}
            </div>
            <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
              {l.summary} · {l.minutes} мин
            </div>
          </Link>
        ))}
      </div>

      <h2 className="mt-8 text-sm font-semibold text-neutral-900 dark:text-paper">Программа</h2>
      <div className="mt-2 space-y-3">
        {DIRECTIONS.map((d) => (
          <section key={d.title} className="rounded-lg border border-neutral-200 p-4 dark:border-line">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-paper">{d.title}</h3>
            <ul className="mt-2 space-y-1.5">
              {d.topics.map((t) => (
                <li key={t.title} className="flex items-start justify-between gap-3 text-sm">
                  {t.slug ? (
                    <Link href={`/academy/${t.slug}`} className="text-neutral-900 underline underline-offset-2 dark:text-paper">
                      {t.title}
                    </Link>
                  ) : (
                    <>
                      <span className="text-neutral-500 dark:text-neutral-400">{t.title}</span>
                      <span className="shrink-0 text-xs text-neutral-400 dark:text-neutral-500">скоро</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
