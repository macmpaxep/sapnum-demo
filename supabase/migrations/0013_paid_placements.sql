-- Новая компания появляется только по одноразовому коду, который администратор
-- создаёт после оплаты. Компании, созданные раньше, не меняются.

-- Администраторы и скрытые профили лежат в закрытой схеме: через API сайта её прочитать нельзя.
-- Сами аккаунты сюда вписываются вручную, их имён в коде быть не должно.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;
create table private.admins (user_id uuid primary key references public.profiles(id) on delete cascade);
create table private.hidden_profiles (user_id uuid primary key references public.profiles(id) on delete cascade);
revoke all on all tables in schema private from public, anon, authenticated;

create function private.is_hidden(p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.hidden_profiles h where h.user_id = p_user);
$$;
revoke execute on function private.is_hidden(uuid) from public;
grant execute on function private.is_hidden(uuid) to anon, authenticated;

-- Отвечает только про того, кто спрашивает.
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.admins a where a.user_id = (select auth.uid()));
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create table public.placements (
  id uuid primary key default gen_random_uuid(),
  code text unique not null default replace(gen_random_uuid()::text, '-', ''),
  note text not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  used_by uuid references public.profiles(id) on delete set null,
  used_at timestamptz,
  company_id uuid references public.companies(id) on delete set null,
  paid_until timestamptz
);
create index placements_created_by_idx on public.placements(created_by);
create index placements_used_by_idx on public.placements(used_by);
create index placements_company_idx on public.placements(company_id);

alter table public.placements enable row level security;
revoke all on public.placements from anon, authenticated;
grant select on public.placements to authenticated;
grant insert (note, created_by) on public.placements to authenticated;
create policy "admins read placements" on public.placements
  for select to authenticated using ((select public.is_admin()));
create policy "admins create placements" on public.placements
  for insert to authenticated with check ((select public.is_admin()) and created_by = (select auth.uid()));

-- Единственный путь создать компанию с сайта: код проверяется и гасится в одной операции.
create or replace function public.create_paid_company(
  p_code text, p_slug text, p_name text, p_industry text, p_description text, p_website text
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_placement uuid;
  v_company uuid;
begin
  if v_user is null then raise exception 'not_authenticated'; end if;
  if private.is_hidden(v_user) then raise exception 'hidden_account'; end if;
  if coalesce(trim(p_name), '') = '' then raise exception 'name_required'; end if;

  select id into v_placement from public.placements
    where code = p_code and used_at is null for update;
  if v_placement is null then raise exception 'code_invalid'; end if;

  -- Два кода в двух вкладках не должны дать одному человеку две компании.
  perform 1 from public.profiles where id = v_user for update;
  if exists (select 1 from public.companies where owner_id = v_user) then
    raise exception 'company_exists';
  end if;

  insert into public.companies (owner_id, slug, name, industry, description, website)
    values (v_user, p_slug, trim(p_name), nullif(trim(p_industry), ''), nullif(trim(p_description), ''), nullif(trim(p_website), ''))
    returning id into v_company;
  insert into public.company_members (company_id, user_id, role) values (v_company, v_user, 'owner');
  insert into public.user_roles (user_id, role) values (v_user, 'business') on conflict do nothing;
  update public.placements
    set used_by = v_user, used_at = now(), company_id = v_company, paid_until = now() + interval '1 year'
    where id = v_placement;
  return p_slug;
end;
$$;
revoke execute on function public.create_paid_company(text, text, text, text, text, text) from public, anon;
grant execute on function public.create_paid_company(text, text, text, text, text, text) to authenticated;

-- Прямое создание в обход кода закрыто.
drop policy "owner can insert company" on public.companies;
-- Раньше любой вошедший мог вписать себя администратором чужой компании.
drop policy "users can add themselves as company member" on public.company_members;

-- Скрытый профиль и его роли видит только сам владелец.
drop policy "profiles are publicly readable" on public.profiles;
create policy "visible profiles are readable" on public.profiles
  for select using (id = (select auth.uid()) or not private.is_hidden(id));
drop policy "roles are publicly readable" on public.user_roles;
create policy "roles of visible profiles are readable" on public.user_roles
  for select using (user_id = (select auth.uid()) or not private.is_hidden(user_id));

-- Чтобы скрытый профиль не выдал себя случайно, он ничего не публикует и никому не пишет.
create policy "hidden accounts do not post" on public.posts as restrictive for insert with check (not private.is_hidden(author_id));
create policy "hidden accounts do not comment" on public.post_comments as restrictive for insert with check (not private.is_hidden(author_id));
create policy "hidden accounts do not like" on public.post_likes as restrictive for insert with check (not private.is_hidden(user_id));
create policy "hidden accounts do not follow" on public.follows as restrictive for insert with check (not private.is_hidden(follower_id) and not private.is_hidden(following_id));
create policy "hidden accounts do not apply" on public.applications as restrictive for insert with check (not private.is_hidden(applicant_id));
create policy "hidden accounts do not chat" on public.conversation_participants as restrictive for insert with check (not private.is_hidden(user_id));

-- Telegram и телефон пользователей больше не отдаются всем через API,
-- и менять их у себя напрямую нельзя: на них держится вход.
revoke select, insert, update on public.profiles from anon, authenticated;
grant select (id, username, display_name, avatar_url, bio, onboarding_completed, created_at, updated_at) on public.profiles to anon, authenticated;
grant insert (id, username, display_name, avatar_url, bio) on public.profiles to authenticated;
grant update (username, display_name, avatar_url, bio, goal, interests, onboarding_completed, updated_at) on public.profiles to authenticated;
