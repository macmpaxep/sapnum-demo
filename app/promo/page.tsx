import type { Metadata } from "next";
import Image from "next/image";
import LeadForm from "@/components/promo/LeadForm";
import OrderLink from "@/components/promo/OrderLink";
import PromoPixel from "@/components/promo/PromoPixel";
import { OFFER_PRICE } from "@/lib/offer";

const title = `Год на SAPNUM и в академии за ${OFFER_PRICE}, три книги в подарок`;
const description = `Страница компании, товары и услуги в каталоге SAPNUM на год и год в академии за ${OFFER_PRICE}. Три книги в подарок. Можно в рассрочку Kaspi на 12 месяцев.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/promo" },
  openGraph: { title, description, type: "website", locale: "ru_RU", url: "/promo", siteName: "SAPNUM", images: ["/og.png"] },
};

const RULES = "https://ozgerim.com/promo/rules";

const steps = [
  { title: "Вы создаёте страницу компании", text: "Чем занимаетесь, где работаете, телефон и WhatsApp." },
  { title: "Добавляете товары и услуги", text: "С фото и ценой. Они попадают в общий каталог." },
  { title: "Заказчик видит вас в поиске", text: "Открывает карточку и звонит или пишет вам сам." },
];

const services = [
  { title: "Год размещения компании на SAPNUM", text: "Страница компании, товары и услуги в каталоге, записи о ваших проектах в ленте." },
  { title: "Год в академии SAPNUM", text: "Академия от основателя международного холдинга: Казахстан, Франция, Африка. Короткие уроки на цифрах: идея, расчёт, типичная ошибка и задание. Сейчас открыты три урока, остальные скоро." },
];

const starters = [
  { title: "Первая услуга в каталоге", text: "Выберите одно дело, которое вы уже умеете, и разместите его с ценой, телефоном и WhatsApp. Так вы проверите идею на людях." },
  { title: "Расчёт на одном клиенте", text: "В академии уже открыт урок о том, сколько остаётся с одного клиента. Посчитайте это до того, как тратить деньги." },
  { title: "Три книги в подарок", text: "Например, «Тетрадь в клетку» о том, как дядя и племянник вели своё дело с 1992 года до наших дней." },
];

const books = [
  { title: "Тетрадь в клетку", cover: "/promo/tetrad.jpg", text: "Роман-дневник двух предпринимателей, дяди и племянника: от мешка сахара в 1992-м до бизнеса наших дней." },
  { title: "Бог и ментальность бизнесмена", cover: "/promo/god.jpg", text: "" },
  { title: "Код денег номадов", cover: "/promo/nomad.jpg", text: "" },
];

const pay = [
  { title: "Kaspi", text: "Напишите нам в WhatsApp, и мы оформим заказ." },
  { title: "Рассрочка Kaspi на 12 месяцев", text: "Размещение и академию можно оплатить в рассрочку." },
  { title: "100% через Freedom Bank", text: "Напишите в WhatsApp или оставьте заявку, и мы выставим счёт." },
];

const grants = [
  ["15 млн ₸", "за первое место"],
  ["7,5 млн ₸", "за второе место"],
  ["3 млн ₸", "за третье место"],
  ["по 100 тыс. ₸", "ещё ста проектам"],
];

const btn = "block rounded-lg bg-gain px-6 py-4 text-center text-base font-semibold text-ink transition-opacity hover:opacity-90 sm:inline-block";
const h2 = "font-display text-2xl font-bold leading-tight md:text-3xl";
const wrap = "mx-auto max-w-content px-6 py-14 md:py-20";
const muted = "text-sm leading-relaxed text-paper/75";

export default function PromoPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-ink pb-24 text-paper md:pb-0">
      <PromoPixel />
      {/* Без меню: из рекламы не уводим на другие страницы. */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-3">
          <span className="font-display text-lg font-bold tracking-tight">SAPNUM</span>
          <OrderLink className="rounded-lg bg-gain px-4 py-2 text-sm font-semibold text-ink">Купить</OrderLink>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-content items-center gap-10 px-6 py-7 md:grid-cols-2 md:py-16">
          <div>
            <h1 className="font-display text-[1.6rem] font-bold leading-[1.18] tracking-tight md:text-[2.5rem]">Ваша компания в&nbsp;каталоге SAPNUM на&nbsp;целый год</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">
              Заказчик ищет в каталоге нужное и звонит вам напрямую. Вместе с размещением вы получаете год в академии SAPNUM и три книги в подарок.
            </p>
            <p className="mt-4 max-w-md text-base font-semibold leading-snug">Вырастим 10&nbsp;000 международных предпринимателей из&nbsp;Казахстана!</p>
            <p className="mt-5 text-4xl font-semibold">{OFFER_PRICE} <span className="text-base font-normal text-paper/75">за год</span></p>
            <p className="mt-1.5 text-sm text-paper/75">Можно в рассрочку Kaspi на&nbsp;12&nbsp;месяцев</p>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
              <OrderLink className={btn}>Купить размещение</OrderLink>
              <a href="#sapnum" className="text-center text-sm underline underline-offset-4">Что такое SAPNUM</a>
            </div>
          </div>
          <Image src="/home-catalog.jpg" alt="Каталог SAPNUM: товары разных компаний по слову «кабель»" width={826} height={668} priority className="w-full rounded-lg border border-line" />
        </div>
      </section>

      <section id="sapnum" className="border-b border-line">
        <div className={wrap}>
          <h2 className={h2}>Что такое SAPNUM</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">
            Сайт, где у каждой компании есть своя страница, а товары и услуги всех компаний собраны в одном каталоге. Каталог открыт для всех, входить не нужно.
          </p>
          <a href="/catalog" target="_blank" className="mt-4 inline-block text-sm text-gain underline underline-offset-4">Открыть каталог и проверить самому</a>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="font-mono text-sm text-gain">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className={`mt-2 ${muted}`}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line">
        <div className={`${wrap} grid gap-10 md:grid-cols-[1fr_300px] md:gap-16`}>
          <div>
            <h2 className={h2}>Что вы получаете за {OFFER_PRICE}</h2>
            <ul className="mt-8 space-y-7">
              {services.map((s) => (
                <li key={s.title}>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className={`mt-2 max-w-xl ${muted}`}>{s.text}</p>
                </li>
              ))}
            </ul>
            <p className={`mt-8 max-w-xl ${muted}`}>Число заказов не гарантируем: оно зависит от вашего товара, цены и того, как заполнена страница.</p>
          </div>
          <figure>
            <Image src="/promo/lesson.jpg" alt="Урок академии SAPNUM «Юнит-экономика на одном клиенте»" width={780} height={1328} className="mx-auto w-full max-w-[300px] rounded-lg border border-line" />
            <figcaption className="mt-3 text-center text-sm">
              <a href="/academy/unit-ekonomika" target="_blank" className="text-gain underline underline-offset-4">Прочитать этот урок</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="start" className="border-b border-line">
        <div className={wrap}>
          <h2 className={h2}>Бизнеса ещё нет? Начните с одной услуги</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">Увольняться ради этого не нужно. За <span className="whitespace-nowrap">{OFFER_PRICE}</span> у вас будет год, чтобы попробовать.</p>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {starters.map((s, i) => (
              <li key={s.title}>
                <span className="font-mono text-sm text-gain">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className={`mt-2 ${muted}`}>{s.text}</p>
              </li>
            ))}
          </ol>
          <OrderLink className={`${btn} mt-10`}>Купить размещение</OrderLink>
        </div>
      </section>

      <section className="border-b border-line bg-panel">
        <div className={wrap}>
          <h2 className={h2}>Три книги в подарок</h2>
          <p className="mt-4 text-base text-paper/75">Дарим каждому, кто купил размещение. Доставим по Казахстану.</p>
          <ul className="mt-8 grid grid-cols-3 gap-3 md:gap-8">
            {books.map((b) => (
              <li key={b.title}>
                <Image src={b.cover} alt={`Обложка книги «${b.title}»`} width={560} height={695} className="w-full rounded-lg" />
                <h3 className="mt-3 text-xs font-semibold leading-snug md:text-lg">{b.title}</h3>
                {b.text ? <p className={`mt-2 hidden md:block ${muted}`}>{b.text}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="buy" className="scroll-mt-4 border-b border-line">
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>Как купить</h2>
            <p className="mt-5 text-4xl font-semibold">{OFFER_PRICE} <span className="text-base font-normal text-paper/75">за год</span></p>
            <p className={`mt-3 max-w-md ${muted}`}>После оплаты мы пришлём вам в WhatsApp личную ссылку. По ней вы создадите страницу компании.</p>
            <OrderLink className={`${btn} mt-6`}>Купить размещение</OrderLink>
            <ul className="mt-8 space-y-5">
              {pay.map((p) => (
                <li key={p.title}>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className={`mt-1 ${muted}`}>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <LeadForm place="top" />
        </div>
      </section>

      <section id="grant" className="border-b border-line">
        <div className={wrap}>
          <h2 className={h2}>Грант на бизнес до 15 млн ₸</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">
            Купившие размещение могут подать свой проект на конкурс «Проекты SAPNUM». Венчурные эксперты выбирают победителей по баллам. Гранты даёт холдинг, который создал бизнес-платформу SAPNUM, академию SAPNUM, IT-проекты и медиаиздания.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {grants.map(([sum, place]) => (
              <li key={sum}>
                <b className="block text-xl font-semibold md:text-2xl">{sum}</b>
                <span className={muted}>{place}</span>
              </li>
            ))}
          </ul>
          <ul className={`mt-8 max-w-2xl list-disc space-y-2 pl-5 ${muted}`}>
            <li>Заявки до 25 мая 2027, результаты 5 июня 2027.</li>
            <li>Участвуют покупатели от 18 лет, которые находятся в Казахстане. Один участник подаёт один проект.</li>
            <li>Зарегистрированный бизнес не обязателен, но идея должна быть проверена на практике: первые продажи, заявки или отзывы людей.</li>
            <li>Гранты получат авторы 103 лучших проектов по баллам экспертов, не каждый участник.</li>
            <li>Отдельной платы за заявку нет. Размещение, академию и книги вы получаете в любом случае.</li>
            <li>Instagram и Meta не организуют конкурс.</li>
          </ul>
          <a href={RULES} target="_blank" rel="noopener" className="mt-6 inline-block text-sm text-gain underline underline-offset-4">Правила конкурса</a>
        </div>
      </section>

      <section>
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>Начните с одной страницы вашей компании</h2>
            <p className="mt-4 text-base leading-relaxed text-paper/75">Год на SAPNUM и в академии за {OFFER_PRICE}. Три книги в подарок доставим по Казахстану.</p>
            <OrderLink className={`${btn} mt-6`}>Купить размещение</OrderLink>
          </div>
          <LeadForm place="bottom" />
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-content flex-wrap justify-between gap-3 px-6 py-8 text-xs text-mute">
          <span>© {new Date().getFullYear()} SAPNUM</span>
          <a href="https://ozgerim.com/kz/promo" className="underline underline-offset-4">Қазақша</a>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink/95 p-3 md:hidden">
        <OrderLink className="block rounded-lg bg-gain px-6 py-3.5 text-center text-base font-semibold text-ink">Купить размещение · {OFFER_PRICE}</OrderLink>
      </div>
    </main>
  );
}
