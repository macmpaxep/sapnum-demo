import PromoPage, { promoMetadata } from "@/components/promo/PromoPage";

export const metadata = promoMetadata("ru");

export default function Page() {
  return <PromoPage lang="ru" />;
}
