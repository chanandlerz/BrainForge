-- ==========================================================
-- BRAIN FORGE • Supabase Schema (PostgreSQL + RLS)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor
-- ==========================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.player_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.player_progress enable row level security;

-- Helper function to check if current user is admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Profiles policies
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin());

-- Player progress policies
create policy "Users can view own progress or admin"
  on public.player_progress for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Users can upsert own progress"
  on public.player_progress for insert
  with check (auth.uid() = user_id or public.is_admin());

create policy "Users can update own progress"
  on public.player_progress for update
  using (auth.uid() = user_id or public.is_admin());
