-- Run once on production Supabase (also included in schema.sql).
create table if not exists public.push_devices (
  token text primary key,
  phone text,
  platform text,
  updated_at timestamptz not null default now()
);

create index if not exists push_devices_phone_idx on public.push_devices (phone);
