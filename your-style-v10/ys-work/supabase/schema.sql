-- schema.sql — 2-bosqich: foydalanuvchi profillari
-- Qayerda ishga tushiriladi: Supabase → chap menyuda "SQL Editor" → "New query" → shu kodni tashlab → "Run"
-- Xavfsiz: qayta ishga tushirsangiz ham xato bermaydi.

-- 1) Profillar jadvali. Har bir ro'yxatdan o'tgan foydalanuvchiga bitta qator.
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text check (char_length(full_name) <= 100),
  avatar_url  text,
  role        text not null default 'user' check (role in ('user', 'moderator', 'admin')),
  is_banned   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 2) Xavfsizlik (RLS) yoqiladi: qoida bo'lmasa — hech kim hech narsa ko'rmaydi.
alter table public.profiles enable row level security;

-- 3) Qoidalar: foydalanuvchi FAQAT o'z profilini ko'radi va o'zgartiradi.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- 4) MUHIM: foydalanuvchi o'z "role" ustunini o'zgartira olmasligi uchun
--    faqat ismi va rasmini o'zgartirishga ruxsat beramiz.
revoke update on public.profiles from authenticated, anon;
grant  update (full_name, avatar_url) on public.profiles to authenticated;

-- 5) Yangi foydalanuvchi ro'yxatdan o'tganda profil qatori o'zi yaratiladi.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'full_name', ''), 100));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 6) Furniture catalog is static in the app; only a user's favorites are stored.
create table if not exists public.furniture_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  furniture_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, furniture_id)
);

-- 7) Community content. Public image URLs point to the community-images bucket.
create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  image_url text not null,
  description text not null check (char_length(description) between 1 and 1200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.community_likes (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.community_saves (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 600),
  created_at timestamptz not null default now()
);

-- 8) Per-user room plans, moodboards and budgets.
create table if not exists public.room_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  room_type text not null check (room_type in ('bedroom', 'living', 'kitchen', 'bathroom', 'office')),
  width numeric(5,2) not null check (width between 1 and 30),
  depth numeric(5,2) not null check (depth between 1 and 30),
  items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.moodboards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  elements jsonb not null default '[]'::jsonb check (jsonb_typeof(elements) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.budget_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  currency text not null default 'UZS' check (currency = 'UZS'),
  planned_budget numeric(16,0) not null check (planned_budget >= 0),
  expenses jsonb not null default '[]'::jsonb check (jsonb_typeof(expenses) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists community_posts_created_at_idx on public.community_posts (created_at desc);
create index if not exists community_comments_post_created_idx on public.community_comments (post_id, created_at);
create index if not exists room_plans_user_updated_idx on public.room_plans (user_id, updated_at desc);
create index if not exists moodboards_user_updated_idx on public.moodboards (user_id, updated_at desc);
create index if not exists budget_plans_user_updated_idx on public.budget_plans (user_id, updated_at desc);

alter table public.furniture_favorites enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_likes enable row level security;
alter table public.community_saves enable row level security;
alter table public.community_comments enable row level security;
alter table public.room_plans enable row level security;
alter table public.moodboards enable row level security;
alter table public.budget_plans enable row level security;

drop policy if exists "profiles_select_community" on public.profiles;
create policy "profiles_select_community" on public.profiles
  for select to authenticated using (true);

drop policy if exists "furniture_favorites_own" on public.furniture_favorites;
create policy "furniture_favorites_own" on public.furniture_favorites
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "community_posts_read" on public.community_posts;
create policy "community_posts_read" on public.community_posts
  for select to authenticated using (true);
drop policy if exists "community_posts_insert_own" on public.community_posts;
create policy "community_posts_insert_own" on public.community_posts
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "community_posts_update_own" on public.community_posts;
create policy "community_posts_update_own" on public.community_posts
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "community_posts_delete_own" on public.community_posts;
create policy "community_posts_delete_own" on public.community_posts
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "community_likes_read" on public.community_likes;
create policy "community_likes_read" on public.community_likes
  for select to authenticated using (true);
drop policy if exists "community_likes_own" on public.community_likes;
create policy "community_likes_own" on public.community_likes
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "community_saves_own" on public.community_saves;
create policy "community_saves_own" on public.community_saves
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "community_comments_read" on public.community_comments;
create policy "community_comments_read" on public.community_comments
  for select to authenticated using (true);
drop policy if exists "community_comments_insert_own" on public.community_comments;
create policy "community_comments_insert_own" on public.community_comments
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "community_comments_delete_own" on public.community_comments;
create policy "community_comments_delete_own" on public.community_comments
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "room_plans_own" on public.room_plans;
create policy "room_plans_own" on public.room_plans
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "moodboards_own" on public.moodboards;
create policy "moodboards_own" on public.moodboards
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "budget_plans_own" on public.budget_plans;
create policy "budget_plans_own" on public.budget_plans
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.furniture_favorites to authenticated;
grant select, insert, update, delete on public.community_posts to authenticated;
grant select, insert, delete on public.community_likes to authenticated;
grant select, insert, delete on public.community_saves to authenticated;
grant select, insert, delete on public.community_comments to authenticated;
grant select, insert, update, delete on public.room_plans to authenticated;
grant select, insert, update, delete on public.moodboards to authenticated;
grant select, insert, update, delete on public.budget_plans to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('community-images', 'community-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "community_images_insert_own" on storage.objects;
create policy "community_images_insert_own" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'community-images' and (storage.foldername(name))[1] = auth.uid()::text
  );
drop policy if exists "community_images_update_own" on storage.objects;
create policy "community_images_update_own" on storage.objects
  for update to authenticated using (
    bucket_id = 'community-images' and (storage.foldername(name))[1] = auth.uid()::text
  ) with check (
    bucket_id = 'community-images' and (storage.foldername(name))[1] = auth.uid()::text
  );
drop policy if exists "community_images_delete_own" on storage.objects;
create policy "community_images_delete_own" on storage.objects
  for delete to authenticated using (
    bucket_id = 'community-images' and (storage.foldername(name))[1] = auth.uid()::text
  );
