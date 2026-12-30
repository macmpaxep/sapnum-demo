// Одно предложение на весь сайт: цена и адрес покупки меняются только здесь.
export const OFFER_PRICE = "15 000 ₸";
export const OFFER_VALUE = 15000;
export const buyUrl = (place: string) => `/promo?from=${place}#buy`;
export const ORDER_URL = `https://wa.me/77753928056?text=${encodeURIComponent("Пишу с сайта sapnum.com, хочу купить размещение на SAPNUM и академию на год за 15 000 ₸. Три книги в подарок")}`;
