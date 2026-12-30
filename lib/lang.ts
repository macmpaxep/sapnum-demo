// Языки страниц для покупателей: русская версия на / и /consult, казахская на /kk и /kk/consult.
export type Lang = "ru" | "kk";
export const homePath = { ru: "/", kk: "/kk" } as const;
export const promoPath = { ru: "/promo", kk: "/kk/promo" } as const;
// /promo (конкурс) временно перенаправлена на /consult, см. next.config.mjs.
export const consultPath = { ru: "/consult", kk: "/kk/consult" } as const;
export const languages = (paths: { ru: string; kk: string }) => ({ ru: paths.ru, kk: paths.kk, "x-default": paths.ru });
