-- admin.sql — profil xavfsizligi + admin panel + ban
-- Qayerda: Supabase -> SQL Editor -> New query -> shu kodni tashlab -> Run. Qayta ishga tushirsangiz xato bermaydi.

-- 1) Admin tekshiruvi (faqat bazadagi "role" ga qaraydi; brauzerga ishonilmaydi)
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin' and not p.is_banned);
$$;

create or replace function public.is_banned_user(p_user uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_banned from public.profiles where id = p_user), false);
$$;

-- 2) Profillar: boshqalar "role" va "is_banned" ustunlarini O'QIY OLMAYDI
revoke select on public.profiles from authenticated, anon;
grant select (id, full_name, avatar_url, created_at) on public.profiles to authenticated;

-- Foydalanuvchi o'z rolini shu funksiya orqali biladi (faqat o'zinikini)
create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

-- 3) Ban qilingan foydalanuvchi post va izoh yoza olmaydi
drop policy if exists "community_posts_insert_own" on public.community_posts;
create policy "community_posts_insert_own" on public.community_posts
  for insert to authenticated with check (auth.uid() = user_id and not public.is_banned_user(auth.uid()));
drop policy if exists "community_comments_insert_own" on public.community_comments;
create policy "community_comments_insert_own" on public.community_comments
  for insert to authenticated with check (auth.uid() = user_id and not public.is_banned_user(auth.uid()));

-- 4) Admin hamjamiyatdagi har qanday post/izohni (va rasmini) o'chira oladi
drop policy if exists "community_posts_admin_delete" on public.community_posts;
create policy "community_posts_admin_delete" on public.community_posts
  for delete to authenticated using (public.is_admin());
drop policy if exists "community_comments_admin_delete" on public.community_comments;
create policy "community_comments_admin_delete" on public.community_comments
  for delete to authenticated using (public.is_admin());
drop policy if exists "community_images_admin_delete" on storage.objects;
create policy "community_images_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'community-images' and public.is_admin());

-- 5) Admin funksiyalari (ichida har safar is_admin() tekshiriladi)
create or replace function public.admin_stats()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return json_build_object(
    'users', (select count(*) from public.profiles),
    'banned', (select count(*) from public.profiles where is_banned),
    'posts', (select count(*) from public.community_posts),
    'comments', (select count(*) from public.community_comments),
    'plans', (select count(*) from public.room_plans),
    'moodboards', (select count(*) from public.moodboards),
    'budgets', (select count(*) from public.budget_plans)
  );
end $$;

create or replace function public.admin_users()
returns table (id uuid, email text, full_name text, role text, is_banned boolean, created_at timestamptz, last_sign_in_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return query
    select p.id, u.email::text, p.full_name, p.role, p.is_banned, p.created_at, u.last_sign_in_at
    from public.profiles p join auth.users u on u.id = p.id
    order by p.created_at desc limit 500;
end $$;

create or replace function public.admin_set_ban(p_user uuid, p_banned boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_user = auth.uid() then raise exception 'cannot_ban_self'; end if;
  if exists (select 1 from public.profiles where id = p_user and role = 'admin') then raise exception 'cannot_ban_admin'; end if;
  update public.profiles set is_banned = p_banned where id = p_user;
end $$;

-- Funksiyalarni faqat kirgan foydalanuvchilar chaqira oladi (anon — yo'q)
revoke all on function public.is_admin(), public.is_banned_user(uuid), public.my_role(), public.admin_stats(), public.admin_users(), public.admin_set_ban(uuid, boolean) from public, anon;
grant execute on function public.is_admin(), public.is_banned_user(uuid), public.my_role(), public.admin_stats(), public.admin_users(), public.admin_set_ban(uuid, boolean) to authenticated;

-- 6) BIRINCHI ADMINNI QO'LDA TAYINLASH (faqat bir marta, o'z emailingiz bilan, alohida query qilib ishga tushiring):
--    update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'SIZNING_EMAILINGIZ');
