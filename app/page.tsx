import Link from "next/link";
import Image from "next/image";
import { OFFER_PRICE, buyUrl } from "@/lib/offer";

const steps = [
  { title: "Вы создаёте страницу компании", text: "Чем занимаетесь, где работаете, телефон и WhatsApp." },
  { title: "Добавляете товары и услуги", text: "С фото и ценой. Они попадают в общий каталог." },
  { title: "Заказчик видит вас в поиске", text: "Открывает карточку и звонит или пишет вам сам." },
];

const includes = [
  { title: "Год на SAPNUM", text: "Страница компании, товары и услуги в каталоге, записи в ленте." },
  { title: "Год в академии", text: "Короткие уроки на цифрах. Три открыты, остальные скоро." },
  { title: "Три книги в подарок", text: "«Тетрадь в клетку», «Бог и ментальность бизнесмена», «Код денег номадов». Доставим по Казахстану." },
];

function Buy({ place }: { place: string }) {
  return (
    <a href={buyUrl(place)} className="block rounded-lg bg-gain px-6 py-4 text-center text-base font-semibold text-ink transition-opacity hover:opacity-90 sm:inline-block">
      Купить размещение
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-ink text-paper">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight">SAPNUM</span>
          <nav className="flex items-center gap-5 text-sm text-paper/80">
            <Link href="/catalog" className="hover:text-paper">Каталог</Link>
            <Link href="/academy" className="hidden hover:text-paper sm:block">Академия</Link>
            <Link href="/login" className="hover:text-paper">Войти</Link>
          </nav>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-content items-center gap-10 px-6 py-9 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-display text-[1.75rem] font-bold leading-[1.15] tracking-tight md:text-[2.6rem]">
              Покажите свою компанию заказчикам
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">
              SAPNUM это каталог товаров и услуг от компаний. Заказчик ищет нужное и звонит вам напрямую.
            </p>
            <p className="mt-6 text-4xl font-semibold">{OFFER_PRICE} <span className="text-base font-normal text-paper/75">за год</span></p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/75">
              Размещение и академия, три книги в подарок. Можно в рассрочку Kaspi на 12 месяцев.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Buy place="home" />
              <Link href="/catalog" className="text-center text-sm underline underline-offset-4">Посмотреть каталог</Link>
            </div>
          </div>
          <Image src="/home-catalog.jpg" alt="Каталог SAPNUM: товары разных компаний по слову «кабель»" width={826} height={668} priority className="w-full rounded-lg border border-line" />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-content px-6 py-14 md:py-20">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Как это работает</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="font-mono text-sm text-gain">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-panel">
        <div className="mx-auto max-w-content px-6 py-14 md:py-20">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Что вы получаете за {OFFER_PRICE}</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {includes.map((s) => (
              <li key={s.title}>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">{s.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Buy place="home-bottom" /></div>
        </div>
      </section>

      <footer className="mx-auto max-w-content px-6 py-8 text-xs text-mute">© {new Date().getFullYear()} SAPNUM</footer>
    </main>
  );
}
