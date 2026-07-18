create extension if not exists pgcrypto;

create table if not exists public.apartments (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  title text not null,
  type text not null check (type in ('Căn hộ', 'Studio', 'Nhà')),
  city text not null default 'Đà Nẵng',
  district text not null,
  address text not null,
  price_vnd integer not null,
  area_m2 numeric not null,
  lease_term_months integer not null,
  status text not null check (status in ('draft', 'published', 'rented', 'archived')),
  images text[] not null default '{}',
  main_image text not null,
  views integer not null default 0,
  is_mine boolean not null default false,
  is_manual boolean not null default true,
  is_sublease boolean not null default false,
  description text not null default '',
  latitude double precision not null default 16.047079,
  longitude double precision not null default 108.206230,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists apartments_status_idx on public.apartments (status);
create index if not exists apartments_type_idx on public.apartments (type);
create index if not exists apartments_price_vnd_idx on public.apartments (price_vnd);
create index if not exists apartments_created_at_idx on public.apartments (created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists apartments_set_updated_at on public.apartments;
create trigger apartments_set_updated_at
before update on public.apartments
for each row
execute function public.set_updated_at();

alter table public.apartments enable row level security;

drop policy if exists "Public can read published apartments" on public.apartments;
create policy "Public can read published apartments"
on public.apartments
for select
to anon, authenticated
using (status = 'published');

-- Demo mode A: quick internal demo with the anon key.
-- Enable these policies only for a disposable/demo project. They allow unauthenticated
-- admin screens to read/write all apartment rows from the browser.
drop policy if exists "Demo anon can read all apartments" on public.apartments;
create policy "Demo anon can read all apartments"
on public.apartments
for select
to anon
using (true);

drop policy if exists "Demo anon can insert apartments" on public.apartments;
create policy "Demo anon can insert apartments"
on public.apartments
for insert
to anon
with check (true);

drop policy if exists "Demo anon can update apartments" on public.apartments;
create policy "Demo anon can update apartments"
on public.apartments
for update
to anon
using (true)
with check (true);

drop policy if exists "Demo anon can delete apartments" on public.apartments;
create policy "Demo anon can delete apartments"
on public.apartments
for delete
to anon
using (true);

-- Demo mode B: safer admin path.
-- Keep the public published SELECT policy above, remove the four "Demo anon" policies,
-- add Supabase Auth for admins, then use authenticated policies like these:
--
-- create policy "Authenticated admins can read all apartments"
-- on public.apartments for select to authenticated using (true);
--
-- create policy "Authenticated admins can insert apartments"
-- on public.apartments for insert to authenticated with check (true);
--
-- create policy "Authenticated admins can update apartments"
-- on public.apartments for update to authenticated using (true) with check (true);
--
-- create policy "Authenticated admins can delete apartments"
-- on public.apartments for delete to authenticated using (true);
