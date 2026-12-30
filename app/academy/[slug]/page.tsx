import BuyPlacement from "@/components/BuyPlacement";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LESSONS, getLesson } from "@/lib/academy";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLesson((await params).slug);
  return lesson ? { title: `${lesson.title} — Академия`, description: lesson.summary } : {};
}

export default async function LessonPage({ params }: Props) {
  const lesson = getLesson((await params).slug);
  if (!lesson) notFound();
  const next = LESSONS[LESSONS.indexOf(lesson) + 1];

  return (
    <article>
      <Link href="/academy" className="text-xs text-neutral-500 hover:underline dark:text-neutral-400">
        ← Академия
      </Link>
      <h1 className="mt-3 text-xl font-semibold text-neutral-900 dark:text-paper">{lesson.title}</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        {lesson.summary} · {lesson.minutes} мин
      </p>

      {lesson.blocks.map((b) => (
        <section key={b.heading} className="mt-6">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-paper">{b.heading}</h2>
          {b.text?.map((t) => (
            <p key={t} className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {t}
            </p>
          ))}
          {b.list && (
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {b.list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {next && (
        <Link
          href={`/academy/${next.slug}`}
          className="mt-8 block rounded-lg border border-neutral-200 px-4 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-line dark:text-paper dark:hover:bg-panel"
        >
          Дальше: {next.title} →
        </Link>
      )}

      <div className="mt-8">
        <BuyPlacement place="lesson" title="Год в академии и страница вашей компании" />
      </div>
    </article>
  );
}
