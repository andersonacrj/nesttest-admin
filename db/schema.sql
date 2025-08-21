-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text check (role in ('admin','ops','read')) default 'read',
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;

-- Shipments
create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  tracking text not null unique,
  carrier text check (carrier in ('fedex','ups','usps','dhl')) not null,
  clinic text not null,
  origin_state text not null,
  dest_state text not null,
  status text check (status in ('Label','Transit','Delivery','Delivered','Exception')) not null default 'Label',
  updated_at timestamptz default now(),
  eta date,
  created_at timestamptz default now()
);
create index if not exists idx_shipments_carrier on public.shipments(carrier);
create index if not exists idx_shipments_status on public.shipments(status);
create index if not exists idx_shipments_states on public.shipments(origin_state, dest_state);
alter table public.shipments enable row level security;

-- RLS policies
-- helper to get role
create or replace function public.current_role() returns text language sql stable as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'read');
$$;

-- Read: any authenticated user
create policy "read shipments" on public.shipments
  for select using (auth.role() = 'authenticated');

-- Insert/Update/Delete restricted to admin/ops
create policy "write shipments" on public.shipments
  for all using (public.current_role() in ('admin','ops'))
  with check (public.current_role() in ('admin','ops'));

-- Profiles RLS: users can read their own profile; admins can read all
create policy "read own profile" on public.profiles
  for select using (id = auth.uid() or public.current_role() = 'admin');

-- Seed sample (remove in prod)
insert into public.shipments (tracking, carrier, clinic, origin_state, dest_state, status, eta)
values
('NT100001', 'fedex','Sunrise OB/GYN','CA','FL','Transit', now()::date + 2),
('NT100002', 'ups','CarePoint','TX','NY','Delivery', now()::date + 1),
('NT100003', 'usps','NorthBay','FL','CA','Delivered', now()::date),
('NT100004', 'dhl','Unity','NY','TX','Exception', now()::date + 3)
on conflict (tracking) do nothing;
