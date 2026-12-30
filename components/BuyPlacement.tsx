import { OFFER_PRICE, buyUrl } from "@/lib/offer";

// Приглашение купить размещение. Показываем только тем, у кого ещё нет своей компании.
export default function BuyPlacement({ place, title = "Хотите такую страницу для своей компании?" }: { place: string; title?: string }) {
  return (
    <aside className="rounded-lg border border-neutral-200 bg-neutral-50 p-5 dark:border-line dark:bg-panel">
      <h2 className="text-base font-semibold text-neutral-900 dark:text-paper">{title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        Год размещения и год в академии за {OFFER_PRICE}. Три книги в подарок. Можно в рассрочку Kaspi на 12 месяцев.
      </p>
      <a href={buyUrl(place)} className="mt-4 inline-block rounded-lg bg-neutral-900 px-5 py-3 text-sm font-semibold text-white dark:bg-gain dark:text-ink">
        Купить размещение
      </a>
    </aside>
  );
}
