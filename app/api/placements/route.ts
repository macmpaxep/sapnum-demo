import { NextResponse } from "next/server";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Создаёт одноразовую ссылку для покупателя. Право проверяет и база (RLS).
export async function POST(req: Request) {
  const user = await getCurrentUser();
  // Посторонним отвечаем так, будто адреса нет.
  if (!user || !(await isAdmin())) return new NextResponse(null, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as { note?: unknown };
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 200) : "";
  if (!note) return NextResponse.json({ error: "Впишите имя или телефон покупателя" }, { status: 400 });

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("placements").insert({ note, created_by: user.id }).select("code").single();
  if (error) return NextResponse.json({ error: "Не удалось создать ссылку" }, { status: 400 });
  return NextResponse.json({ code: data.code });
}
