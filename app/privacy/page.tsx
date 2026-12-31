import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Как мы используем ваши данные | SAPNUM",
  description: "Какие данные SAPNUM получает из заявки и зачем они нужны.",
};

// На эту страницу ссылается форма заявки в рекламе Meta. Текст подтвердил владелец 31.12.2026.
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
        <p>Когда вы оставляете заявку на сайте или в рекламе SAPNUM в Instagram и Threads, мы получаем имя, номер телефона и ответ на вопрос формы.</p>
        <p>Данные нужны, чтобы связаться с вами по заявке, оформить покупку и договориться о разборе.</p>
        <p>Мы их не продаём и не публикуем. Если хотите, чтобы мы удалили ваши данные, напишите нам в WhatsApp:{" "}
          <a href="https://wa.me/77753928056" className="whitespace-nowrap underline underline-offset-4">+7 775 392 80 56</a>.
        </p>
      </article>
    </main>
  );
}
