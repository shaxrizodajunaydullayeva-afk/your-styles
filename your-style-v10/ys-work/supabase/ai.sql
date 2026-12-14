-- ============================================================
-- Your Style — AI chat: kunlik limit (har bir foydalanuvchiga 15 ta savol)
-- Supabase → SQL Editor → New query → shu kodni tashlang → Run.  (Takror ishga tushirsa ham xato bermaydi.)
-- Xavfsizlik: jadval va funksiyalar FAQAT server (Edge Function, service_role) uchun. Brauzer ularga tegolmaydi.
-- Kun chegarasi Toshkent vaqti bilan.
-- ============================================================

create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day     date not null,
  count   int  not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;   -- hech qanday siyosat yo'q = oddiy foydalanuvchi o'qiy/yoza olmaydi
revoke all on public.ai_usage from anon, authenticated;

-- Savol berishdan oldin chaqiriladi: limit tugamagan bo'lsa hisobni 1 ga oshiradi va yangi sonni qaytaradi; tugagan bo'lsa -1.
create or replace function public.ai_take_quota(p_user uuid, p_limit int) returns int
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Tashkent')::date; n int;
begin
  insert into public.ai_usage (user_id, day, count) values (p_user, d, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
    where public.ai_usage.count < p_limit
  returning count into n;
  return coalesce(n, -1);
end $$;

-- AI xizmati xato bersa savolni qaytarib beradi (foydalanuvchi bekorga sarflamasin)
create or replace function public.ai_refund(p_user uuid) returns void
language sql security definer set search_path = public as $$
  update public.ai_usage set count = greatest(count - 1, 0)
  where user_id = p_user and day = (now() at time zone 'Asia/Tashkent')::date;
$$;

revoke all on function public.ai_take_quota(uuid, int) from public, anon, authenticated;
revoke all on function public.ai_refund(uuid)          from public, anon, authenticated;
grant execute on function public.ai_take_quota(uuid, int) to service_role;
grant execute on function public.ai_refund(uuid)          to service_role;
