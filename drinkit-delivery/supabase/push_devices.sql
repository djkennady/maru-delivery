-- Optional dedicated table (not required).
-- Production uses app_state key `push_devices` so no migration is needed.
-- Keep this file if you later want a normalized table at scale.
create table if not exists public.push_devices (
  token text primary key,
  phone text,
  platform text,
  updated_at timestamptz not null default now()
);

create index if not exists push_devices_phone_idx on public.push_devices (phone);
