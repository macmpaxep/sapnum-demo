import type { Metadata } from "next";
import PrivacyText from "@/components/PrivacyText";

export const metadata: Metadata = {
  title: "Как мы используем ваши данные | SAPNUM",
  description: "Какие данные SAPNUM получает из заявки и зачем они нужны.",
};

// На эту страницу ссылается форма заявки в рекламе Meta.
export default function Page() {
  return (
    <main lang="ru" className="min-h-screen bg-ink text-paper">
      <header className="border-b border-line">
        <div className="mx-auto max-w-2xl px-6 py-4">
          <a href="/consult" className="font-display text-lg font-bold tracking-tight">SAPNUM</a>
        </div>
      </header>
      <article className="mx-auto max-w-2xl space-y-5 px-6 py-12 text-base leading-relaxed text-paper/90">
        <h1 className="font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">Как мы используем ваши данные</h1>
        <PrivacyText lang="ru" />
      </article>
    </main>
  );
}
