"use client";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { Lang } from "@/lib/lang";
import { ADVICE_URL, ORDER_URL, REVIEW_URL } from "@/lib/offer";
import { offerValue, track } from "@/lib/pixel";

// Открывает WhatsApp: это и начало оформления, и обращение.
export default function OrderLink({ lang, review, className, children }: { lang: Lang; review?: boolean; className: string; children: React.ReactNode }) {
  return (
    <a
      href={(review ? REVIEW_URL : ORDER_URL)[lang]}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        track("InitiateCheckout", offerValue);
        track("Contact");
      }}
    >
      {children}
    </a>
  );
}

// Бесплатный совет в переписке: это обращение, а не начало покупки, поэтому только Contact.
export function AdviceLink({ lang, className, children }: { lang: Lang; className: string; children: React.ReactNode }) {
  return (
    <a href={ADVICE_URL[lang]} target="_blank" rel="noopener noreferrer" className={className} onClick={() => track("Contact")}>
      <WhatsAppIcon className="h-5 w-5 shrink-0 fill-current" />
      {children}
    </a>
  );
}

// Кнопка покупки с подписью: человек заранее видит, что откроется WhatsApp.
export function OrderButton({ lang, review, className = "", linkClassName, children }: { lang: Lang; review?: boolean; className?: string; linkClassName: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <OrderLink lang={lang} review={review} className={linkClassName}>{children}</OrderLink>
      <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-paper/75">
        <WhatsAppIcon className="h-3.5 w-3.5 fill-[#25D366]" />
        {lang === "kk" ? "WhatsApp арқылы" : "в WhatsApp"}
      </p>
    </div>
  );
}
