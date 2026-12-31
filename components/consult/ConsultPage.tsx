import type { Metadata } from "next";
import Image from "next/image";
import LangSwitch from "@/components/LangSwitch";
import LeadForm from "@/components/promo/LeadForm";
import OrderLink, { AdviceLink, OrderButton } from "@/components/promo/OrderLink";
import { content as promo } from "@/components/promo/PromoPage";
import PromoPixel from "@/components/promo/PromoPixel";
import { consultPath, languages, type Lang } from "@/lib/lang";
import { OFFER_PRICE } from "@/lib/offer";

// Страница личного разбора. С 31.12.2026 временно заменяет /promo с конкурсом (перенаправление в next.config.mjs).
// Описание размещения, книг и оплаты берём из PromoPage, чтобы условия не разошлись.
// Разбор проводит основатель холдинга, не Айбар: Айбар вымышлен. Инвестиций не обещаем.
// Сначала один бесплатный совет в WhatsApp, потом платный разбор (решение владельца, 31.12.2026). Возврат денег не обещаем.
// Казахские тексты написал Claude, носитель языка их ещё не проверял.
const content = {
  ru: {
    metaTitle: "Личный разбор вашего бизнеса с основателем холдинга Özgerim",
    metaText: `Сначала один совет в WhatsApp бесплатно. Потом 30 минут один на один о вашем бизнесе. Разбор входит в год на SAPNUM и в академии за ${OFFER_PRICE}. Три книги в подарок.`,
    buyShort: "Купить",
    buy: "Купить и записаться",
    title: "Личный разбор вашего\u00a0бизнеса за\u00a030\u00a0минут",
    lead: "Один на один по телефону или в WhatsApp. Смотрим ваши цифры, что мешает расти и готов ли бизнес к инвестициям.",
    who: "Проводит основатель холдинга Özgerim, который развивает бизнес в Казахстане, Франции и странах Африки.",
    adviceTitle: "Сначала один совет бесплатно",
    adviceText: "Напишите в WhatsApp, что хотите решить. Основатель холдинга Özgerim ответит одним советом. Захотите разобрать подробно, запишем на личный разбор.",
    adviceBtn: "Получить совет в WhatsApp",
    includes: "за год на SAPNUM и в академии, разбор входит в цену",
    installment: "Можно в рассрочку Kaspi на\u00a012\u00a0месяцев. Три книги в\u00a0подарок",
    sheetTitle: "Пример: магазин, один месяц",
    sheet: [["Выручка", "3 200 000 ₸"], ["Закуп", "− 1 750 000 ₸"], ["Зарплаты", "− 780 000 ₸"], ["Аренда", "− 350 000 ₸"], ["Реклама", "− 200 000 ₸"]],
    sheetSum: ["Осталось", "120 000 ₸"],
    sheetNote: "Продажи есть, а денег почти не остаётся. С такого листа удобно начать разбор.",
    howTitle: "Как проходит разбор",
    how: [
      { title: "Один совет бесплатно", text: "Вы пишете в WhatsApp, что хотите решить, и получаете один совет. Платить на этом шаге не нужно." },
      { title: "До разбора", text: "Если хотите разобрать всё подробно, покупаете разбор. После оплаты присылаете в WhatsApp, чем занимаетесь, примерные цифры за месяц и вопрос, который не получается решить. Договариваемся о времени." },
      { title: "30 минут разговора", text: "Смотрим, откуда приходят деньги и куда уходят, и разбираем ваш вопрос." },
      { title: "После", text: "Вы понимаете, за что взяться сначала и чего не хватает для разговора с инвестором." },
    ],
    forTitle: "С чем приходят",
    forWhom: [
      { title: "Бизнес уже работает", text: "Продажи есть, а прибыли мало. Всё держится на вас. Хотите открыть вторую точку или искать инвестора и не знаете, готовы ли." },
      { title: "Бизнеса ещё нет", text: "Приходите с идеей. Посчитаем, сколько может остаться с одного клиента и как проверить спрос, прежде чем тратить деньги." },
    ],
    termsTitle: "Что важно знать до оплаты",
    terms: [
      "Проводим 15 разборов в месяц. Если места на этот месяц заняты, запишем вас на следующий.",
      "Бесплатно даём один совет на человека, в переписке. Личный разбор платный.",
      "Одна покупка даёт один разбор на 30 минут.",
      "Мы не обещаем инвестиций и не гарантируем рост продаж. Решения по бизнесу принимаете вы.",
      "Что вы расскажете на разборе, мы не публикуем.",
    ],
    restTitle: `Что ещё входит в ${OFFER_PRICE}`,
    afterPay: "После оплаты мы договоримся с вами о времени разбора и пришлём в WhatsApp личную ссылку, по которой вы создадите страницу компании на SAPNUM.",
    author: "Автор книг указан как Айбар Абилов. Это псевдоним, лицо тоже вымышленное. За ним стоит основатель холдинга Özgerim.",
    closeTitle: "Приходите с одним вопросом, который давно не можете решить",
    closeText: `Первый совет в WhatsApp бесплатный. Личный разбор входит в год на SAPNUM и в академии за ${OFFER_PRICE}. Три книги в подарок доставим по Казахстану.`,
  },
  kk: {
    metaTitle: "Özgerim холдингінің негізін қалаушымен бизнесіңізді жеке талдау",
    metaText: `Алдымен WhatsApp-та бір кеңес тегін. Содан кейін бизнесіңіз туралы екеуара 30 минут. Талдау SAPNUM мен академиядағы бір жылға кіреді: ${OFFER_PRICE}. Сыйға үш кітап.`,
    buyShort: "Сатып алу",
    buy: "Сатып алып, жазылу",
    title: "Бизнесіңізді 30\u00a0минутта жеке\u00a0талдау",
    lead: "Телефон немесе WhatsApp арқылы екеуара сөйлесеміз. Сандарыңызды, өсуге не кедергі екенін және бизнестің инвестицияға қаншалықты дайын екенін қараймыз.",
    who: "Талдауды Қазақстанда, Францияда және Африка елдерінде бизнес дамытып келе жатқан Özgerim холдингінің негізін қалаушы жүргізеді.",
    adviceTitle: "Алдымен бір кеңес тегін",
    adviceText: "Нені шешкіңіз келетінін WhatsApp-қа жазыңыз. Özgerim холдингінің негізін қалаушы бір кеңес береді. Толығырақ талдағыңыз келсе, жеке талдауға жазамыз.",
    adviceBtn: "WhatsApp-та кеңес алу",
    includes: "SAPNUM мен академияда бір жыл, талдау бағаға кіреді",
    installment: "Kaspi арқылы 12\u00a0айға бөліп төлеуге болады. Сыйға үш\u00a0кітап",
    sheetTitle: "Мысал: дүкен, бір ай",
    sheet: [["Түсім", "3 200 000 ₸"], ["Тауар сатып алу", "− 1 750 000 ₸"], ["Жалақы", "− 780 000 ₸"], ["Жалдау ақысы", "− 350 000 ₸"], ["Жарнама", "− 200 000 ₸"]],
    sheetSum: ["Қалғаны", "120 000 ₸"],
    sheetNote: "Сатылым бар, бірақ ақша қалмайды деуге болады. Талдауды осындай парақтан бастаған ыңғайлы.",
    howTitle: "Талдау қалай өтеді",
    how: [
      { title: "Бір кеңес тегін", text: "Нені шешкіңіз келетінін WhatsApp-қа жазасыз да, бір кеңес аласыз. Бұл қадамда төлеудің қажеті жоқ." },
      { title: "Талдауға дейін", text: "Бәрін толық талдағыңыз келсе, талдауды сатып аласыз. Төлемнен кейін немен айналысатыныңызды, бір айдағы шамамен алынған сандарды және шеше алмай жүрген сұрағыңызды WhatsApp-қа жібересіз. Уақытын келісеміз." },
      { title: "30 минут әңгіме", text: "Ақша қайдан келіп, қайда кететінін қарап, сұрағыңызды талдаймыз." },
      { title: "Талдаудан кейін", text: "Алдымен неден бастау керегін және инвестормен сөйлесу үшін не жетіспейтінін түсінесіз." },
    ],
    forTitle: "Қандай сұрақпен келеді",
    forWhom: [
      { title: "Бизнес жұмыс істеп тұр", text: "Сатылым бар, бірақ пайда аз. Бәрі сізге тіреліп тұр. Екінші нүкте ашқыңыз немесе инвестор іздегіңіз келеді, бірақ дайын екеніңізді білмейсіз." },
      { title: "Бизнес әлі жоқ", text: "Идеяңызбен келіңіз. Бір клиенттен қанша қалуы мүмкін екенін есептейміз және ақша жұмсамас бұрын сұранысты қалай тексеруге болатынын қараймыз." },
    ],
    termsTitle: "Төлемге дейін білу маңызды",
    terms: [
      "Айына 15 талдау өткіземіз. Осы айда орын қалмаса, келесі айға жазамыз.",
      "Бір адамға хат арқылы бір кеңес тегін беріледі. Жеке талдау ақылы.",
      "Бір сатып алуға 30 минуттық бір талдау кіреді.",
      "Инвестиция уәде етпейміз және сатылымның өсуіне кепілдік бермейміз. Бизнес бойынша шешімді өзіңіз қабылдайсыз.",
      "Талдауда айтқаныңызды жарияламаймыз.",
    ],
    restTitle: `${OFFER_PRICE} бағасына тағы не кіреді`,
    afterPay: "Төлемнен кейін талдау уақытын келісеміз және SAPNUM-да компания парақшасын жасайтын жеке сілтемені WhatsApp-қа жібереміз.",
    author: "Кітаптардың авторы ретінде Айбар Әбілов көрсетілген. Бұл бүркеншік ат, бет-бейнесі де ойдан шығарылған. Оның артында Özgerim холдингінің негізін қалаушы тұр.",
    closeTitle: "Көптен шеше алмай жүрген бір сұрағыңызбен келіңіз",
    closeText: `WhatsApp-тағы бірінші кеңес тегін. SAPNUM мен академияда бір жыл және жеке талдау: ${OFFER_PRICE}. Сыйға берілетін үш кітапты Қазақстан бойынша жеткіземіз.`,
  },
};

export function consultMetadata(lang: Lang): Metadata {
  const { metaTitle: title, metaText: description } = content[lang];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: consultPath[lang], languages: languages(consultPath) },
    openGraph: { title, description, type: "website", locale: lang === "kk" ? "kk_KZ" : "ru_RU", url: consultPath[lang], siteName: "SAPNUM", images: ["/og.png"] },
  };
}

const btn = "block rounded-lg bg-gain px-6 py-4 text-center text-base font-semibold text-ink transition-opacity hover:opacity-90";
const adviceBtn = "mt-4 flex items-center justify-center gap-2 rounded-lg border border-gain px-4 py-3.5 text-base font-semibold text-gain transition-colors hover:bg-gain hover:text-ink sm:w-fit";
const h2 = "font-display text-2xl font-bold leading-tight md:text-3xl";
const wrap = "mx-auto max-w-content px-6 py-14 md:py-20";
const muted = "text-sm leading-relaxed text-paper/75";

export default function ConsultPage({ lang }: { lang: Lang }) {
  const t = content[lang];
  const p = promo[lang];
  return (
    <main lang={lang} className="min-h-screen overflow-x-clip bg-ink pb-28 text-paper md:pb-0">
      <PromoPixel />
      {/* Без меню: из рекламы не уводим на другие страницы. */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-3">
          <span className="font-display text-lg font-bold tracking-tight">SAPNUM</span>
          <div className="flex items-center gap-3">
            <LangSwitch lang={lang} paths={consultPath} />
            <OrderLink review lang={lang} className="rounded-lg bg-gain px-4 py-2 text-sm font-semibold text-ink">{t.buyShort}</OrderLink>
          </div>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-content items-center gap-10 px-6 py-7 md:grid-cols-2 md:gap-16 md:py-16">
          <div>
            <h1 className="font-display text-[1.6rem] font-bold leading-[1.18] tracking-tight md:text-[2.5rem]">{t.title}</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">{t.lead}</p>
            <p className="mt-4 max-w-md text-base font-semibold leading-snug">{t.who}</p>
            <div className="mt-6 max-w-md rounded-lg border border-line bg-panel p-5">
              <h2 className="text-lg font-semibold">{t.adviceTitle}</h2>
              <p className={`mt-2 ${muted}`}>{t.adviceText}</p>
              <AdviceLink lang={lang} className={adviceBtn}>{t.adviceBtn}</AdviceLink>
            </div>
            <p className="mt-5 text-4xl font-semibold">{OFFER_PRICE}</p>
            <p className="mt-1.5 text-sm text-paper/75">{t.includes}</p>
            <p className="mt-1 text-sm text-paper/75">{t.installment}</p>
            <OrderButton review lang={lang} className="mt-5 sm:w-fit" linkClassName={btn}>{t.buy}</OrderButton>
          </div>
          <figure className="rounded-lg bg-[#fdfbf3] p-5 text-[#1c1c1e] md:p-8">
            <figcaption className="text-sm text-[#6b6960]">{t.sheetTitle}</figcaption>
            <dl className="mt-3 tabular-nums">
              {t.sheet.map(([name, sum]) => (
                <div key={name} className="flex justify-between gap-4 border-b border-[#e4dfd0] py-2.5">
                  <dt>{name}</dt>
                  <dd className="whitespace-nowrap font-medium">{sum}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 pt-4 text-xl font-bold text-[#b3261e]">
                <dt>{t.sheetSum[0]}</dt>
                <dd className="whitespace-nowrap">{t.sheetSum[1]}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-[#4a4943]">{t.sheetNote}</p>
          </figure>
        </div>
      </section>

      <section id="razbor" className="border-b border-line">
        <div className={wrap}>
          <h2 className={h2}>{t.howTitle}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {t.how.map((s, i) => (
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
        <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>{t.forTitle}</h2>
            <ul className="mt-8 space-y-7">
              {t.forWhom.map((s) => (
                <li key={s.title}>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className={`mt-2 max-w-xl ${muted}`}>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>{t.termsTitle}</h2>
            <ul className="mt-8 list-disc space-y-3 pl-5 text-sm leading-relaxed text-paper/75">
              {t.terms.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="sapnum" className="border-b border-line bg-panel">
        <div className={wrap}>
          <h2 className={h2}>{t.restTitle}</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-2 md:gap-16">
            {p.services.map((s) => (
              <li key={s.title}>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className={`mt-2 ${muted}`}>{s.text}</p>
              </li>
            ))}
          </ul>
          <a href="/catalog" className="mt-6 inline-block text-sm text-gain underline underline-offset-4">{p.openCatalog}</a>
          <h3 id="books" className="mt-14 scroll-mt-4 text-xl font-semibold">{p.giftTitle}</h3>
          <p className={`mt-2 ${muted}`}>{p.giftText}</p>
          <ul className="mt-6 grid gap-8 md:grid-cols-3">
            {p.books.map((b) => (
              <li key={b.title} className="flex gap-5">
                <Image src={b.cover} alt={p.coverAlt(b.title)} width={560} height={695} className="h-auto w-28 shrink-0 self-start rounded-lg" />
                <div>
                  <h4 className="font-semibold leading-snug">{b.title}</h4>
                  <p className={`mt-2 ${muted}`}>{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={`mt-8 max-w-2xl ${muted}`}>{t.author}</p>
        </div>
      </section>

      <section id="buy" className="scroll-mt-4 border-b border-line">
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>{p.howToBuy}</h2>
            <p className="mt-5 text-4xl font-semibold">{OFFER_PRICE}</p>
            <p className="mt-1.5 text-sm text-paper/75">{t.includes}</p>
            <p className={`mt-4 max-w-md ${muted}`}>{t.afterPay}</p>
            <OrderButton review lang={lang} className="mt-6 sm:w-fit" linkClassName={btn}>{t.buy}</OrderButton>
            <ul className="mt-8 space-y-5">
              {p.pay.map((x) => (
                <li key={x.title}>
                  <h3 className="font-semibold">{x.title}</h3>
                  <p className={`mt-1 ${muted}`}>{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <LeadForm review lang={lang} place="top" />
        </div>
      </section>

      <section>
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>{t.closeTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-paper/75">{t.closeText}</p>
            <AdviceLink lang={lang} className={adviceBtn}>{t.adviceBtn}</AdviceLink>
            <OrderButton review lang={lang} className="mt-6 sm:w-fit" linkClassName={btn}>{t.buy}</OrderButton>
          </div>
          <LeadForm review lang={lang} place="bottom" />
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-content flex-wrap justify-between gap-3 px-6 py-8 text-xs text-mute">
          <span>© {new Date().getFullYear()} SAPNUM</span>
          <a href={consultPath[lang === "ru" ? "kk" : "ru"]} className="underline underline-offset-4">{lang === "ru" ? "Қазақша" : "Русская версия"}</a>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink px-3 pb-2 pt-3 md:hidden">
        <OrderButton review lang={lang} linkClassName="block rounded-lg bg-gain px-4 py-3 text-center text-base font-semibold text-ink">{t.buy} · {OFFER_PRICE}</OrderButton>
      </div>
    </main>
  );
}
