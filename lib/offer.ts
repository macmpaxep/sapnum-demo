import { consultPath, type Lang } from "./lang";

// Одно предложение на весь сайт: цена и адрес покупки меняются только здесь.
export const OFFER_PRICE = "15\u00a0000\u00a0₸";
export const OFFER_VALUE = 15000;
export const buyUrl = (place: string, lang: Lang = "ru") => `${consultPath[lang]}?from=${place}#buy`;
const wa = (text: string) => `https://wa.me/77753928056?text=${encodeURIComponent(text)}`;
// Готовое сообщение: лёгкий вопрос, а не «хочу купить», чтобы человеку было не страшно написать.
export const ORDER_URL: Record<Lang, string> = {
  ru: wa("Здравствуйте! Подскажите, пожалуйста, как работает размещение на SAPNUM и что в него входит?"),
  kk: wa("Сәлеметсіз бе! SAPNUM-да орналастыру қалай жұмыс істейді және оған не кіреді?"),
};
// То же предложение со страницы личного разбора.
export const REVIEW_URL: Record<Lang, string> = {
  ru: wa("Здравствуйте! Подскажите, пожалуйста, как проходит личный разбор бизнеса и что в него входит?"),
  kk: wa("Сәлеметсіз бе! Бизнесті жеке талдау қалай өтеді және оған не кіреді?"),
};
