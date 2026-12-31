import { OFFER_VALUE } from "./offer";

// Meta Pixel работает только на /consult и /promo. Личных данных в событиях нет.
export const META_PIXEL_ID = "1714976077025101";

// Второй счётчик, «SAPNUM 2»: его видит рекламный кабинет, откуда идёт реклама на /consult.
// Каждое событие уходит в оба счётчика. Счётчик книг (ozgerim.com) сюда не ставить.
export const META_PIXEL_IDS = [META_PIXEL_ID, "3168702236808227"];

// Ссылка с ?test=1 выключает пиксель в этом браузере, ?test=0 включает обратно:
// свои проверки не должны попадать в результаты рекламы.
export const TEST_MODE_SCRIPT = `(function(){if(typeof window.__snTest==="boolean")return window.__snTest;
var p=new URLSearchParams(location.search).get("test"),on=p==="1";
try{if(p==="1")localStorage.setItem("sn_test","1");else if(p==="0")localStorage.removeItem("sn_test");
else on=localStorage.getItem("sn_test")==="1"}catch(e){}
return window.__snTest=on})()`;

export const offerValue = {
  value: OFFER_VALUE,
  currency: "KZT",
  content_name: "SAPNUM: размещение и академия на год",
  content_type: "product",
  content_ids: ["sapnum-year"],
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    __snTest?: boolean;
  }
}

// Пиксель может загрузиться позже события, поэтому несколько секунд пробуем ещё раз.
export function track(event: string, params?: Record<string, unknown>, attempt = 0) {
  if (typeof window === "undefined" || window.__snTest) return;
  if (typeof window.fbq !== "function") {
    if (attempt < 20) setTimeout(() => track(event, params, attempt + 1), 300);
    return;
  }
  window.fbq("track", event, params ?? {});
}
