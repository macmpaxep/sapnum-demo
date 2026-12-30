import { redirect } from "next/navigation";
import TopBar from "@/components/demo/TopBar";
import MobileTabBar from "@/components/demo/MobileTabBar";
import CompanyOnboardingForm from "@/components/company/CompanyOnboardingForm";
import BuyPlacement from "@/components/BuyPlacement";
import { getCurrentUser } from "@/lib/auth";
import { getCompanySlugForUser } from "@/lib/companies";

export default async function NewCompanyPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  const user = await getCurrentUser();
  // Без ссылки после оплаты показываем предложение, входить для этого не нужно.
  if (!user && code) redirect(`/login?next=${encodeURIComponent(`/co/new?code=${encodeURIComponent(code)}`)}`);

  const existingSlug = user ? await getCompanySlugForUser(user.id) : null;
  if (existingSlug) redirect(`/co/${existingSlug}`);

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden dark:bg-ink dark:text-neutral-100">
      <TopBar />
      <div className="mx-auto max-w-[560px] px-4 md:px-6 py-10 pb-24 md:pb-10">
        {code ? (
          <>
            <h1 className="text-lg font-semibold text-neutral-900 dark:text-paper">Расскажите о своей компании</h1>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Размещение оплачено на год. Заполните страницу, потом добавите товары и услуги.
            </p>
            <div className="mt-6">
              <CompanyOnboardingForm code={code} />
            </div>
          </>
        ) : (
          <>
            <BuyPlacement place="new" title="Разместите свою компанию на SAPNUM" />
            <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
              Уже оплатили? Откройте ссылку, которую мы прислали вам в WhatsApp.
            </p>
          </>
        )}
      </div>
      <MobileTabBar />
    </div>
  );
}
