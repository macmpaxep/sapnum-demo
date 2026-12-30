import { notFound } from "next/navigation";
import TopBar from "@/components/demo/TopBar";
import PlacementForm from "@/components/admin/PlacementForm";
import { isAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
const day = (iso: string) => new Date(iso).toLocaleDateString("ru-RU", { timeZone: "Asia/Almaty" });

export default async function PlacementsPage() {
  if (!(await isAdmin())) notFound();

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("placements")
    .select("id, note, created_at, used_at, paid_until, companies(name, slug)")
    .order("created_at", { ascending: false })
    .limit(200);
  const rows = (data ?? []) as unknown as {
    id: string; note: string; created_at: string; used_at: string | null; paid_until: string | null;
    companies: { name: string; slug: string } | null;
  }[];

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-ink dark:text-neutral-100">
      <TopBar />
      <main className="mx-auto max-w-[640px] px-4 py-8 md:px-6">
        <h1 className="text-lg font-semibold">Открыть доступ после оплаты</h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Получили оплату: впишите покупателя, скопируйте ссылку и отправьте её в WhatsApp. Ссылка работает один раз.
        </p>
        <PlacementForm />
        <h2 className="mt-10 text-sm font-semibold">Выданные ссылки</h2>
        {rows.length === 0 && <p className="mt-2 text-sm text-neutral-500">Пока нет.</p>}
        <ul className="mt-2 divide-y divide-neutral-200 dark:divide-line">
          {rows.map((r) => (
            <li key={r.id} className="py-3 text-sm">
              <div className="font-medium">{r.note}</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Выдана {day(r.created_at)}.{" "}
                {r.used_at && r.paid_until
                  ? `Компания «${r.companies?.name ?? "удалена"}», оплачено до ${day(r.paid_until)}`
                  : "Ещё не использована"}
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
