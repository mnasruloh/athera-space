begin;

create table if not exists public.athera_content (
  key text primary key check (key in ('menu', 'promo', 'beranda')),
  draft jsonb not null,
  published jsonb not null,
  version integer not null default 1 check (version >= 1),
  updated_at timestamptz not null default now()
);

alter table public.athera_content enable row level security;
revoke all on table public.athera_content from public, anon, authenticated;
grant select, insert, update on table public.athera_content to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('athera-media', 'athera-media', false, 3000000, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

commit;
