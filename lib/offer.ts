import { consultPath, type Lang } from "./lang";

// Одно предложение на весь сайт: цена и адрес покупки меняются только здесь.
export const OFFER_PRICE = "15\u00a0000\u00a0₸";
export const OFFER_VALUE = 15000;
export const buyUrl = (place: string, lang: Lang = "ru") => `${consultPath[lang]}?from=${place}#buy`;
const wa = (text: string) => `https://wa.me/77753928056?text=${encodeURIComponent(text)}`;
export const ORDER_URL: Record<Lang, string> = {
  ru: wa("Пишу с сайта sapnum.com, хочу купить размещение на SAPNUM и академию на год за 15 000 ₸. Три книги в подарок"),
  kk: wa("sapnum.com сайтынан жазып отырмын: 15 000 ₸-ге SAPNUM-да бір жылдық орналастыру мен академияны сатып алғым келеді. Үш кітап сыйға"),
};
// То же предложение со страницы личного разбора.
export const REVIEW_URL: Record<Lang, string> = {
  ru: wa("Пишу с сайта sapnum.com, хочу купить год на SAPNUM и в академии за 15 000 ₸ и записаться на личный разбор бизнеса. Три книги в подарок"),
  kk: wa("sapnum.com сайтынан жазып отырмын: 15 000 ₸-ге SAPNUM мен академияда бір жылды сатып алып, бизнесімді жеке талдауға жазылғым келеді. Үш кітап сыйға"),
};
