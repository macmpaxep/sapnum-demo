"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { consultPath, type Lang } from "@/lib/lang";
import { OFFER_PRICE } from "@/lib/offer";

const wa = (text: string) => `https://wa.me/77753928056?text=${encodeURIComponent(text)}`;

const content = {
  ru: {
    bar: `Год на SAPNUM за ${OFFER_PRICE}`,
    back: "Вернуться к разбору бизнеса",
    booksBar: "Комплект из трёх книг",
    booksBack: "Вернуться на страницу книг",
    help: "Написать в поддержку в WhatsApp",
    title: "Есть вопрос? Напишите нам",
    tip: "И напомним: в год на SAPNUM входит личный разбор вашего бизнеса, 30 минут с основателем холдинга Özgerim.",
    write: "Написать в WhatsApp",
    review: "О личном разборе",
    close: "Закрыть",
    url: wa("Здравствуйте! Пишу с сайта sapnum.com, у меня вопрос: "),
  },
  kk: {
    bar: `SAPNUM-да бір жыл: ${OFFER_PRICE}`,
    back: "Бизнес талдауға оралу",
    booksBar: "Үш кітап топтамасы",
    booksBack: "Кітаптар парақшасына оралу",
    help: "WhatsApp арқылы қолдау қызметіне жазу",
    title: "Сұрағыңыз бар ма? Бізге жазыңыз",
    tip: "Еске саламыз: SAPNUM-дағы бір жылға бизнесіңізді жеке талдау кіреді, Özgerim холдингінің негізін қалаушымен 30 минут.",
    write: "WhatsApp-қа жазу",
    review: "Жеке талдау туралы",
    close: "Жабу",
    url: wa("Сәлеметсіз бе! sapnum.com сайтынан жазып отырмын, сұрағым бар: "),
  },
};

const FROM = "sn_from_promo"; // страница, с которой человек ушёл гулять по сайту
// Со страницы книг (ozgerim.com) приходят по ссылке ?from=bundle или ?from=bundle-kk. У неё своё предложение, поэтому о разборе не напоминаем.
const BOOKS_URL = { ru: "https://ozgerim.com/bundle", kk: "https://ozgerim.com/kz/bundle" };
const SOURCES = {
  ru: { lang: "ru", books: false },
  kk: { lang: "kk", books: false },
  bundle: { lang: "ru", books: true },
  "bundle-kk": { lang: "kk", books: true },
} as const;
type Source = keyof typeof SOURCES;
const isSource = (v: string | null): v is Source => v !== null && Object.keys(SOURCES).includes(v);
const TIP = "sn_review_tip"; // когда напоминание о разборе показали в последний раз
const TIP_DELAY = 20_000;
const TIP_PAUSE = 7 * 24 * 60 * 60 * 1000;

const NO_HELP = ["/admin", "/messages"];
const NO_BAR = [...NO_HELP, "/login", "/onboarding", "/dashboard", "/settings", "/co/new", "/company/new"];
const inside = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(`${p}/`));

const read = (store: "localStorage" | "sessionStorage", key: string) => {
  try { return window[store].getItem(key); } catch { return null; }
};
const save = (store: "localStorage" | "sessionStorage", key: string, value: string) => {
  try { window[store].setItem(key, value); } catch { /* память браузера закрыта */ }
};

// Помогает не потеряться: полоска возвращает на промо-страницу, кнопка открывает поддержку в WhatsApp.
// Нажатия здесь в пиксель не отправляем: вопрос в поддержку ещё не покупка.
export default function VisitorHelp() {
  const path = usePathname();
  const promo = path === consultPath.ru || path === consultPath.kk;
  const landing = promo || path === "/" || path === "/kk";
  const [from, setFrom] = useState<Source | null>(null);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    // Метка страницы книг заменяет метку промо и держится до конца визита.
    const link = new URLSearchParams(window.location.search).get("from");
    let v = read("sessionStorage", FROM);
    if (link === "bundle" || link === "bundle-kk") v = link;
    else if (promo && !v?.startsWith("bundle")) v = path === consultPath.kk ? "kk" : "ru";
    if (v) save("sessionStorage", FROM, v);
    setFrom(isSource(v) ? v : null);
  }, [path, promo]);

  const source = from ? SOURCES[from] : null;
  const books = source?.books ?? false;
  const quiet = promo || books || inside(path, NO_BAR);
  useEffect(() => {
    if (quiet) return setTip(false);
    if (Date.now() - Number(read("localStorage", TIP) ?? 0) < TIP_PAUSE) return;
    const timer = setTimeout(() => {
      save("localStorage", TIP, String(Date.now()));
      setTip(true);
    }, TIP_DELAY);
    return () => clearTimeout(timer);
  }, [quiet]);

  const lang: Lang = path === "/kk" || path.startsWith("/kk/") ? "kk" : landing ? "ru" : source?.lang ?? "ru";
  const t = content[lang];
  const reviewUrl = consultPath[lang];

  return (
    <>
      {source && (books || !landing) && !inside(path, NO_BAR) ? (
        <div lang={lang} className="sticky top-0 z-[55] border-b border-line bg-ink text-paper">
          <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-4 md:px-6">
            <span className="text-xs leading-snug text-paper/75 md:text-sm">{books ? t.booksBar : t.bar}</span>
            <a href={books ? BOOKS_URL[source.lang] : reviewUrl} className="shrink-0 rounded-lg bg-gain px-3 py-2 text-xs font-semibold text-ink md:px-4 md:text-sm">{books ? t.booksBack : t.back}</a>
          </div>
        </div>
      ) : null}
      {inside(path, NO_HELP) ? null : (
        <div lang={lang} className={`fixed right-4 z-30 flex flex-col items-end gap-3 md:bottom-6 md:right-6 ${landing && !promo ? "bottom-5" : "bottom-[6.75rem]"}`}>
          {tip ? (
            <div role="status" className="relative w-[min(20rem,calc(100vw-2rem))] rounded-lg border border-line bg-panel p-5 pr-11 text-paper shadow-xl">
              <button type="button" onClick={() => setTip(false)} aria-label={t.close} className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center text-2xl leading-none text-paper/75 hover:text-paper">×</button>
              <p className="font-semibold">{t.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">{t.tip}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gain">
                <a href={t.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{t.write}</a>
                <a href={reviewUrl} className="underline underline-offset-4">{t.review}</a>
              </div>
            </div>
          ) : null}
          <a href={t.url} target="_blank" rel="noopener noreferrer" aria-label={t.help} title={t.help} className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-opacity hover:opacity-90 md:h-14 md:w-14">
            <WhatsAppIcon className="h-6 w-6 fill-white md:h-7 md:w-7" />
          </a>
        </div>
      )}
    </>
  );
}
