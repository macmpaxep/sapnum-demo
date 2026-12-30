import type { Lang } from "@/lib/lang";

// Обычная ссылка, а не next/link: вторая версия страницы должна загрузиться заново, вместе с пикселем на /promo.
export default function LangSwitch({ lang, paths }: { lang: Lang; paths: Record<Lang, string> }) {
  const other: Lang = lang === "ru" ? "kk" : "ru";
  return (
    <a
      href={paths[other]}
      hrefLang={other}
      lang={other}
      aria-label={other === "kk" ? "Қазақша нұсқасы" : "Русская версия"}
      className="rounded-lg border border-line px-3 py-2 text-sm font-semibold text-paper transition-colors hover:border-gain"
    >
      {other === "kk" ? "KZ" : "RU"}
    </a>
  );
}
