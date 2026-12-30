// Языки страниц для покупателей: русская версия на / и /promo, казахская на /kk и /kk/promo.
export type Lang = "ru" | "kk";
export const homePath = { ru: "/", kk: "/kk" } as const;
export const promoPath = { ru: "/promo", kk: "/kk/promo" } as const;
export const languages = (paths: { ru: string; kk: string }) => ({ ru: paths.ru, kk: paths.kk, "x-default": paths.ru });
