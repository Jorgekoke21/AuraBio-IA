-- Esquema de referencia sincronizado con la migración activa.
-- La fuente de aplicación sigue siendo:
-- supabase/migrations/20260605173500_user_assessments.sql

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  answers jsonb not null,
  profile jsonb not null,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.recommendation_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  result jsonb not null,
  risk_level text not null,
  safety_flags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists assessments_user_created_at_idx on public.assessments(user_id, created_at desc);
create index if not exists recommendation_results_user_created_at_idx on public.recommendation_results(user_id, created_at desc);
create index if not exists recommendation_results_assessment_id_idx on public.recommendation_results(assessment_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.assessments enable row level security;
alter table public.recommendation_results enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
on public.profiles for insert
to authenticated
with check ((select auth.uid()) = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Users can read own assessments" on public.assessments;
create policy "Users can read own assessments"
on public.assessments for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own assessments" on public.assessments;
create policy "Users can insert own assessments"
on public.assessments for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can read own recommendation results" on public.recommendation_results;
create policy "Users can read own recommendation results"
on public.recommendation_results for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own recommendation results" on public.recommendation_results;
create policy "Users can insert own recommendation results"
on public.recommendation_results for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1
    from public.assessments
    where assessments.id = recommendation_results.assessment_id
      and assessments.user_id = (select auth.uid())
  )
);
