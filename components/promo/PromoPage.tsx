import type { Metadata } from "next";
import Image from "next/image";
import LangSwitch from "@/components/LangSwitch";
import LeadForm from "@/components/promo/LeadForm";
import OrderLink, { OrderButton } from "@/components/promo/OrderLink";
import PopupLink from "@/components/promo/PopupLink";
import ContestRules from "@/components/promo/ContestRules";
import PromoPixel from "@/components/promo/PromoPixel";
import { getLesson } from "@/lib/academy";
import { languages, promoPath, type Lang } from "@/lib/lang";
import { OFFER_PRICE } from "@/lib/offer";

// Казахские тексты написал Claude, носитель языка их ещё не проверял.
// Книги пока вышли только на русском, поэтому обложки и названия одинаковы в обеих версиях.
const content = {
  ru: {
    metaTitle: `Год на SAPNUM и в академии за ${OFFER_PRICE}, три книги в подарок`,
    metaText: `Страница компании, товары и услуги в каталоге SAPNUM на год и год в академии за ${OFFER_PRICE}. Три книги в подарок. Можно в рассрочку Kaspi на 12 месяцев.`,
    buyShort: "Купить",
    buy: "Купить размещение",
    title: "Ваша компания в\u00a0каталоге SAPNUM на\u00a0целый год",
    lead: "Заказчик ищет в каталоге нужное и звонит вам напрямую. Вместе с размещением вы получаете год в академии SAPNUM и три книги в подарок.",
    slogan: "Вырастим 10\u00a0000 международных предпринимателей из\u00a0Казахстана!",
    year: "за год",
    installment: "Можно в рассрочку Kaspi на\u00a012\u00a0месяцев",
    catalogAlt: "Каталог SAPNUM: товары разных компаний по слову «кабель»",
    aboutTitle: "Что такое SAPNUM",
    about: "Сайт, где у каждой компании есть своя страница, а товары и услуги всех компаний собраны в одном каталоге. Каталог открыт для всех, входить не нужно.",
    openCatalog: "Открыть каталог и проверить самому",
    steps: [
      { title: "Вы создаёте страницу компании", text: "Чем занимаетесь, где работаете, телефон и WhatsApp." },
      { title: "Добавляете товары и услуги", text: "С фото и ценой. Они попадают в общий каталог." },
      { title: "Заказчик видит вас в поиске", text: "Открывает карточку и звонит или пишет вам сам." },
    ],
    getTitle: `Что вы получаете за ${OFFER_PRICE}`,
    services: [
      { title: "Год размещения компании на SAPNUM", text: "Страница компании, товары и услуги в каталоге, записи о ваших проектах в ленте." },
      { title: "Год в академии SAPNUM", text: "Академия от основателя международного холдинга: Казахстан, Франция, Африка. Короткие уроки на цифрах: идея, расчёт, типичная ошибка и задание. Сейчас открыты три урока, остальные скоро." },
    ],
    noPromise: "Число заказов не гарантируем: оно зависит от вашего товара, цены и того, как заполнена страница.",
    lessonAlt: "Урок академии SAPNUM «Юнит-экономика на одном клиенте»",
    lessonLink: "Прочитать этот урок",
    startTitle: "Бизнеса ещё нет? Начните с одной услуги",
    startText: `Увольняться ради этого не нужно. За ${OFFER_PRICE} у вас будет год, чтобы попробовать.`,
    starters: [
      { title: "Первая услуга в каталоге", text: "Выберите одно дело, которое вы уже умеете, и разместите его с ценой, телефоном и WhatsApp. Так вы проверите идею на людях." },
      { title: "Расчёт на одном клиенте", text: "В академии уже открыт урок о том, сколько остаётся с одного клиента. Посчитайте это до того, как тратить деньги." },
      { title: "Три книги в подарок", text: "Например, «Тетрадь в клетку» о том, как дядя и племянник вели своё дело с 1992 года до наших дней." },
    ],
    giftTitle: "Три книги в подарок",
    giftText: "Дарим каждому, кто купил размещение. Доставим по Казахстану.",
    coverAlt: (b: string) => `Обложка книги «${b}»`,
    books: [
      { title: "Тетрадь в клетку", cover: "/promo/tetrad.jpg", text: "Роман-дневник двух предпринимателей, дяди и племянника: от мешка сахара в 1992-м до бизнеса наших дней." },
      { title: "Бог и ментальность бизнесмена", cover: "/promo/god.jpg", text: "О том, как честная вера меняет человека в бизнесе: как он принимает решения, переносит потери и спит по ночам." },
      { title: "Код денег номадов", cover: "/promo/nomad.jpg", text: "О том, как деньги двигались в степи, где не было банков, но был кредит." },
    ],
    howToBuy: "Как купить",
    afterPay: "После оплаты мы пришлём вам в WhatsApp личную ссылку. По ней вы создадите страницу компании.",
    pay: [
      { title: "Kaspi", text: "Напишите нам в WhatsApp, и мы оформим заказ." },
      { title: "Рассрочка Kaspi на 12 месяцев", text: "Размещение и академию можно оплатить в рассрочку." },
      { title: "100% через Freedom Bank", text: "Напишите в WhatsApp или оставьте заявку, и мы выставим счёт." },
    ],
    grantTitle: "Грант на бизнес до 15 млн ₸",
    grantText: "Купившие размещение могут подать свой проект на конкурс «Проекты SAPNUM». Венчурные эксперты выбирают победителей по баллам. Гранты даёт холдинг, который создал бизнес-платформу SAPNUM, академию SAPNUM, IT-проекты и медиаиздания.",
    grants: [["15 млн ₸", "за первое место"], ["7,5 млн ₸", "за второе место"], ["3 млн ₸", "за третье место"], ["по 100 тыс. ₸", "ещё ста проектам"]],
    terms: [
      "Заявки до 25 мая 2027, результаты 5 июня 2027.",
      "Участвуют покупатели от 18 лет, которые находятся в Казахстане. Один участник подаёт один проект.",
      "Зарегистрированный бизнес не обязателен, но идея должна быть проверена на практике: первые продажи, заявки или отзывы людей.",
      "Гранты получат авторы 103 лучших проектов по баллам экспертов, не каждый участник.",
      "Отдельной платы за заявку нет. Размещение, академию и книги вы получаете в любом случае.",
      "Instagram и Meta не организуют конкурс.",
    ],
    rules: "Правила конкурса",
    rulesTitle: "Правила конкурса «Проекты SAPNUM»",
    rulesUrl: "https://ozgerim.com/promo/rules",
    aibarName: "Айбар Абилов",
    aibarRole: "Герой и автор книг, которые вы получите в подарок",
    aibarText: [
      "Айбар Абилов — псевдоним, лицо тоже вымышленное. За ним стоит основатель холдинга Özgerim. Он развивает бизнес в сфере финансов во Франции, странах Африки и Казахстане, а также в IT и медиа.",
      "В «Тетради в клетку» Айбар и его дядя Каныш рассказывают о семейном деле.",
      "Ещё две книги о том, что стоит за решениями предпринимателя: о вере и о деньгах.",
    ],
    aibarLink: "Посмотреть книги",
    closeTitle: "Начните с одной страницы вашей компании",
    closeText: `Год на SAPNUM и в академии за ${OFFER_PRICE}. Три книги в подарок доставим по Казахстану.`,
  },
  kk: {
    metaTitle: `SAPNUM мен академияда бір жыл: ${OFFER_PRICE}, сыйға үш кітап`,
    metaText: `Компания парақшасы, SAPNUM каталогындағы тауарлар мен қызметтер және академияда бір жыл: ${OFFER_PRICE}. Сыйға үш кітап. Kaspi арқылы 12 айға бөліп төлеуге болады.`,
    buyShort: "Сатып алу",
    buy: "Орналастыруды сатып алу",
    title: "Компанияңыз SAPNUM каталогында бір\u00a0жыл тұрады",
    lead: "Тапсырыс беруші каталогтан керегін іздеп, сізге тікелей хабарласады. Орналастырумен бірге SAPNUM академиясына бір жылдық қолжетімділік және сыйға үш кітап аласыз.",
    slogan: "Қазақстаннан 10\u00a0000 халықаралық кәсіпкер өсіреміз!",
    year: "бір жылға",
    installment: "Kaspi арқылы 12\u00a0айға бөліп төлеуге болады",
    catalogAlt: "SAPNUM каталогы: «кабель» сөзі бойынша бірнеше компанияның тауарлары",
    aboutTitle: "SAPNUM деген не",
    about: "Әр компанияның өз парақшасы бар сайт. Барлық компанияның тауарлары мен қызметтері бір каталогқа жиналған. Каталог бәріне ашық, кіру қажет емес.",
    openCatalog: "Каталогты ашып, өзіңіз тексеріңіз",
    steps: [
      { title: "Компания парақшасын жасайсыз", text: "Немен айналысасыз, қайда жұмыс істейсіз, телефон және WhatsApp." },
      { title: "Тауарлар мен қызметтерді қосасыз", text: "Фотосы және бағасымен. Олар ортақ каталогқа түседі." },
      { title: "Тапсырыс беруші сізді іздеуден көреді", text: "Карточканы ашып, өзі қоңырау шалады немесе жазады." },
    ],
    getTitle: `${OFFER_PRICE} төлеп, не аласыз`,
    services: [
      { title: "Компанияның SAPNUM-да бір жыл орналасуы", text: "Компания парақшасы, каталогтағы тауарлар мен қызметтер, лентада жобаларыңыз туралы жазбалар." },
      { title: "SAPNUM академиясында бір жыл", text: "Халықаралық холдинг негізін қалаушының академиясы: Қазақстан, Франция, Африка. Сандарға негізделген қысқа сабақтар: идея, есеп, жиі кездесетін қате және тапсырма. Қазір үш сабақ ашық, қалғаны жақында. Сабақтар орыс тілінде." },
    ],
    noPromise: "Тапсырыс санына кепілдік бермейміз: ол тауарыңызға, бағаңызға және парақшаның қалай толтырылғанына байланысты.",
    lessonAlt: "SAPNUM академиясының «Юнит-экономика на одном клиенте» сабағы",
    lessonLink: "Осы сабақты оқу (орыс тілінде)",
    startTitle: "Бизнесіңіз әлі жоқ па? Бір қызметтен бастаңыз",
    startText: `Ол үшін жұмыстан шығудың қажеті жоқ. ${OFFER_PRICE} төлесеңіз, байқап көруге бір жылыңыз болады.`,
    starters: [
      { title: "Каталогтағы алғашқы қызмет", text: "Қолыңыздан келетін бір істі таңдап, оны бағасымен, телефоныңызбен және WhatsApp-пен орналастырыңыз. Осылай идеяны адамдар арқылы тексересіз." },
      { title: "Бір клиентке есеп", text: "Академияда бір клиенттен қанша қалатыны туралы сабақ ашық тұр. Ақша жұмсамас бұрын осыны есептеңіз." },
      { title: "Сыйға үш кітап", text: "Мысалы, «Тетрадь в клетку» ағасы мен жиенінің 1992 жылдан бүгінге дейін өз ісін қалай жүргізгені туралы." },
    ],
    giftTitle: "Сыйға үш кітап",
    giftText: "Орналастыруды сатып алған әр адамға сыйлаймыз. Қазақстан бойынша жеткіземіз. Кітаптар әзірге орыс тілінде.",
    coverAlt: (b: string) => `«${b}» кітабының мұқабасы`,
    books: [
      { title: "Тетрадь в клетку", cover: "/promo/tetrad.jpg", text: "Екі кәсіпкердің, ағасы мен жиенінің роман-күнделігі: 1992 жылғы бір қап қанттан бүгінгі бизнеске дейін." },
      { title: "Бог и ментальность бизнесмена", cover: "/promo/god.jpg", text: "Шынайы сенім кәсіпкерді қалай өзгертетіні туралы: ол қалай шешім қабылдайды, шығынды қалай көтереді және түнде қалай ұйықтайды." },
      { title: "Код денег номадов", cover: "/promo/nomad.jpg", text: "Банк болмаған, бірақ несие болған далада ақшаның қалай айналғаны туралы." },
    ],
    howToBuy: "Қалай сатып алуға болады",
    afterPay: "Төлемнен кейін WhatsApp-қа жеке сілтеме жібереміз. Сол арқылы компания парақшасын жасайсыз.",
    pay: [
      { title: "Kaspi", text: "Бізге WhatsApp-қа жазыңыз, тапсырысты рәсімдейміз." },
      { title: "Kaspi арқылы 12 айға бөліп төлеу", text: "Орналастыру мен академияны бөліп төлеуге болады." },
      { title: "Freedom Bank арқылы 100% төлеу", text: "WhatsApp-қа жазыңыз немесе өтінім қалдырыңыз, төлем шотын жібереміз." },
    ],
    grantTitle: "15 млн ₸-ге дейін бизнес-грант",
    grantText: "Орналастыруды сатып алғандар өз жобасын «SAPNUM жобалары» байқауына ұсына алады. Жеңімпаздарды венчурлік сарапшылар ұпай бойынша таңдайды. Грантты SAPNUM бизнес-платформасын, SAPNUM академиясын, IT-жобалар мен медиабасылымдарды құрған холдинг береді.",
    grants: [["15 млн ₸", "бірінші орынға"], ["7,5 млн ₸", "екінші орынға"], ["3 млн ₸", "үшінші орынға"], ["100 мың ₸-ден", "тағы жүз жобаға"]],
    terms: [
      "Өтінімдер 2027 жылғы 25 мамырға дейін, нәтижелер 2027 жылғы 5 маусымда.",
      "Қазақстанда жүрген, 18 жасқа толған сатып алушылар қатысады. Бір қатысушы бір жоба ұсынады.",
      "Тіркелген бизнес міндетті емес, бірақ идея іс жүзінде тексерілген болуы керек: алғашқы сатылымдар, өтінімдер немесе адамдардың пікірлері.",
      "Грантты әр қатысушы емес, сарапшылардың ұпайы бойынша үздік 103 жобаның авторы алады.",
      "Өтінім үшін бөлек ақы алынбайды. Орналастыруды, академияны және кітаптарды кез келген жағдайда аласыз.",
      "Instagram мен Meta байқауды ұйымдастырмайды.",
    ],
    rules: "Байқау ережелері",
    rulesTitle: "«SAPNUM жобалары» байқауының ережелері",
    rulesUrl: "https://ozgerim.com/kz/promo/rules",
    aibarName: "Айбар Әбілов",
    aibarRole: "Сыйға берілетін кітаптардың кейіпкері және авторы",
    aibarText: [
      "Айбар Әбілов — бүркеншік ат, бет-бейнесі де ойдан шығарылған. Оның артында Özgerim холдингінің негізін қалаушы тұр. Ол Францияда, Африка елдерінде және Қазақстанда қаржы саласында, сондай-ақ IT пен медиада бизнес дамытып келеді.",
      "«Тетрадь в клетку» кітабында Айбар мен оның ағасы Қаныш отбасылық іс туралы әңгімелейді.",
      "Қалған екі кітап кәсіпкердің шешімдерінің артында не тұрғаны туралы: сенім мен ақша.",
    ],
    aibarLink: "Кітаптарды көру",
    closeTitle: "Компанияңыздың бір парақшасынан бастаңыз",
    closeText: `SAPNUM мен академияда бір жыл: ${OFFER_PRICE}. Сыйға берілетін үш кітапты Қазақстан бойынша жеткіземіз.`,
  },
};

export function promoMetadata(lang: Lang): Metadata {
  const { metaTitle: title, metaText: description } = content[lang];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: promoPath[lang], languages: languages(promoPath) },
    openGraph: { title, description, type: "website", locale: lang === "kk" ? "kk_KZ" : "ru_RU", url: promoPath[lang], siteName: "SAPNUM", images: ["/og.png"] },
  };
}

const btn = "block rounded-lg bg-gain px-6 py-4 text-center text-base font-semibold text-ink transition-opacity hover:opacity-90";
const h2 = "font-display text-2xl font-bold leading-tight md:text-3xl";
const wrap = "mx-auto max-w-content px-6 py-14 md:py-20";
const muted = "text-sm leading-relaxed text-paper/75";

const lesson = getLesson("unit-ekonomika")!;

function LessonText() {
  return (
    <div lang="ru" className="space-y-6">
      <p className={muted}>{lesson.summary} · {lesson.minutes} мин</p>
      {lesson.blocks.map((b) => (
        <section key={b.heading}>
          <h3 className="font-semibold">{b.heading}</h3>
          {b.text?.map((x) => <p key={x} className={`mt-1.5 ${muted}`}>{x}</p>)}
          {b.list ? (
            <ul className={`mt-1.5 list-disc space-y-1.5 pl-5 ${muted}`}>
              {b.list.map((x) => <li key={x}>{x}</li>)}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

export default function PromoPage({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <main lang={lang} className="min-h-screen overflow-x-clip bg-ink pb-28 text-paper md:pb-0">
      <PromoPixel />
      {/* Без меню: из рекламы не уводим на другие страницы. */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-3">
          <span className="font-display text-lg font-bold tracking-tight">SAPNUM</span>
          <div className="flex items-center gap-3">
            <LangSwitch lang={lang} paths={promoPath} />
            <OrderLink lang={lang} className="rounded-lg bg-gain px-4 py-2 text-sm font-semibold text-ink">{t.buyShort}</OrderLink>
          </div>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-content items-center gap-10 px-6 py-7 md:grid-cols-2 md:py-16">
          <div>
            <h1 className="font-display text-[1.6rem] font-bold leading-[1.18] tracking-tight md:text-[2.5rem]">{t.title}</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">
              {t.lead}
            </p>
            <p className="mt-4 max-w-md text-base font-semibold leading-snug">{t.slogan}</p>
            <p className="mt-5 text-4xl font-semibold">{OFFER_PRICE} <span className="text-base font-normal text-paper/75">{t.year}</span></p>
            <p className="mt-1.5 text-sm text-paper/75">{t.installment}</p>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:gap-6">
              <OrderButton lang={lang} linkClassName={btn}>{t.buy}</OrderButton>
              <a href="#sapnum" className="text-center text-sm sm:pt-[1.1rem] underline underline-offset-4">{t.aboutTitle}</a>
            </div>
          </div>
          <Image src="/home-catalog.jpg" alt={t.catalogAlt} width={826} height={668} priority className="w-full rounded-lg border border-line" />
        </div>
      </section>

      <section id="sapnum" className="border-b border-line">
        <div className={wrap}>
          <h2 className={h2}>{t.aboutTitle}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">
            {t.about}
          </p>
          <a href="/catalog" target="_blank" className="mt-4 inline-block text-sm text-gain underline underline-offset-4">{t.openCatalog}</a>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {t.steps.map((s, i) => (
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
            <h2 className={h2}>{t.getTitle}</h2>
            <ul className="mt-8 space-y-7">
              {t.services.map((s) => (
                <li key={s.title}>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className={`mt-2 max-w-xl ${muted}`}>{s.text}</p>
                </li>
              ))}
            </ul>
            <p className={`mt-8 max-w-xl ${muted}`}>{t.noPromise}</p>
          </div>
          <figure>
            <Image src="/promo/lesson.jpg" alt={t.lessonAlt} width={780} height={1328} className="mx-auto w-full max-w-[300px] rounded-lg border border-line" />
            <figcaption className="mt-3 text-center text-sm">
              <PopupLink lang={lang} href={`/academy/${lesson.slug}`} title={lesson.title} label={t.lessonLink} className="text-gain underline underline-offset-4">
                <LessonText />
              </PopupLink>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="start" className="border-b border-line">
        <div className={wrap}>
          <h2 className={h2}>{t.startTitle}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">{t.startText}</p>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {t.starters.map((s, i) => (
              <li key={s.title}>
                <span className="font-mono text-sm text-gain">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className={`mt-2 ${muted}`}>{s.text}</p>
              </li>
            ))}
          </ol>
          <OrderButton lang={lang} className="mt-10 sm:w-fit" linkClassName={btn}>{t.buy}</OrderButton>
        </div>
      </section>

      <section id="books" className="scroll-mt-4 border-b border-line bg-panel">
        <div className={wrap}>
          <h2 className={h2}>{t.giftTitle}</h2>
          <p className="mt-4 text-base text-paper/75">{t.giftText}</p>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {t.books.map((b) => (
              <li key={b.title} className="flex gap-5 md:block">
                <Image src={b.cover} alt={t.coverAlt(b.title)} width={560} height={695} className="h-auto w-28 shrink-0 self-start rounded-lg md:w-full" />
                <div>
                  <h3 className="text-lg font-semibold leading-snug md:mt-4">{b.title}</h3>
                  <p className={`mt-2 ${muted}`}>{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="buy" className="scroll-mt-4 border-b border-line">
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>{t.howToBuy}</h2>
            <p className="mt-5 text-4xl font-semibold">{OFFER_PRICE} <span className="text-base font-normal text-paper/75">{t.year}</span></p>
            <p className={`mt-3 max-w-md ${muted}`}>{t.afterPay}</p>
            <OrderButton lang={lang} className="mt-6 sm:w-fit" linkClassName={btn}>{t.buy}</OrderButton>
            <ul className="mt-8 space-y-5">
              {t.pay.map((p) => (
                <li key={p.title}>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className={`mt-1 ${muted}`}>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <LeadForm lang={lang} place="top" />
        </div>
      </section>

      <section id="grant" className="border-b border-line">
        {/* Айбар стоит справа от гранта на компьютере и после него на телефоне. */}
        <div className={`${wrap} grid gap-14 md:grid-cols-[1fr_300px] md:gap-12 lg:grid-cols-[1fr_340px] lg:gap-16`}>
          <div>
            <h2 className={h2}>{t.grantTitle}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">{t.grantText}</p>
            <ul className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {t.grants.map(([sum, place]) => (
                <li key={sum}>
                  <b className="block whitespace-nowrap text-xl font-semibold">{sum}</b>
                  <span className={muted}>{place}</span>
                </li>
              ))}
            </ul>
            <ul className={`mt-8 max-w-2xl list-disc space-y-2 pl-5 ${muted}`}>
              {t.terms.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <PopupLink lang={lang} href={t.rulesUrl} title={t.rulesTitle} label={t.rules} className="mt-6 inline-block text-sm text-gain underline underline-offset-4">
              <ContestRules lang={lang} href={t.rulesUrl} />
            </PopupLink>
          </div>
          <aside id="aibar" aria-label={t.aibarName}>
            <Image src="/promo/aibar-portrait.jpg" alt={t.aibarName} width={748} height={935} className="w-full rounded-lg" />
            <h2 className="mt-5 font-display text-xl font-bold leading-tight">{t.aibarName}</h2>
            <p className="mt-2 text-sm font-semibold leading-snug">{t.aibarRole}</p>
            {t.aibarText.map((x) => (
              <p key={x} className={`mt-3 ${muted}`}>{x}</p>
            ))}
            <a href="#books" className="mt-4 inline-block text-sm text-gain underline underline-offset-4">{t.aibarLink}</a>
          </aside>
        </div>
      </section>

      <section>
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className={h2}>{t.closeTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-paper/75">{t.closeText}</p>
            <OrderButton lang={lang} className="mt-6 sm:w-fit" linkClassName={btn}>{t.buy}</OrderButton>
          </div>
          <LeadForm lang={lang} place="bottom" />
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-content flex-wrap justify-between gap-3 px-6 py-8 text-xs text-mute">
          <span>© {new Date().getFullYear()} SAPNUM</span>
          <a href={promoPath[lang === "ru" ? "kk" : "ru"]} className="underline underline-offset-4">{lang === "ru" ? "Қазақша" : "Русская версия"}</a>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink px-3 pb-2 pt-3 md:hidden">
        <OrderButton lang={lang} linkClassName="block rounded-lg bg-gain px-6 py-3 text-center text-base font-semibold text-ink">{t.buy} · {OFFER_PRICE}</OrderButton>
      </div>
    </main>
  );
}
