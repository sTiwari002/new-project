-- Bhagwat.live initial schema. Apply in Supabase SQL Editor as project owner.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  start_date date,
  end_date date,
  daily_timing text not null default '',
  venue_name text not null default '',
  address text not null default '',
  maps_url text not null default '',
  contact_info text not null default '',
  description text not null default '',
  image_url text not null default '',
  status text not null default 'upcoming' check (status in ('upcoming','completed')),
  created_at timestamptz not null default now()
);
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Bhagwat Katha',
  image_url text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 200),
  phone text not null default '',
  message text not null check (char_length(message) between 1 and 4000),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.admin_users enable row level security;
alter table public.programs enable row level security;
alter table public.gallery enable row level security;
alter table public.site_settings enable row level security;
alter table public.contact_messages enable row level security;

create policy "Admins can read administrator roster" on public.admin_users for select to authenticated using (public.is_admin());
create policy "Public can read programs" on public.programs for select to anon, authenticated using (true);
create policy "Admins manage programs" on public.programs for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public can read gallery" on public.gallery for select to anon, authenticated using (true);
create policy "Admins manage gallery" on public.gallery for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public can read site settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Admins manage site settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public can submit contact messages" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "Admins read contact messages" on public.contact_messages for select to authenticated using (public.is_admin());
create policy "Admins delete contact messages" on public.contact_messages for delete to authenticated using (public.is_admin());

grant select on public.programs, public.gallery, public.site_settings to anon, authenticated;
grant insert, update, delete on public.programs, public.gallery, public.site_settings to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;
grant select on public.admin_users to authenticated;

-- Public photo reads, administrator-only upload/delete for the site-media bucket.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 8388608, allowed_mime_types = excluded.allowed_mime_types;
create policy "Public can view site media" on storage.objects for select to anon, authenticated using (bucket_id = 'site-media');
create policy "Admins upload site media" on storage.objects for insert to authenticated with check (bucket_id = 'site-media' and public.is_admin());
create policy "Admins update site media" on storage.objects for update to authenticated using (bucket_id = 'site-media' and public.is_admin()) with check (bucket_id = 'site-media' and public.is_admin());
create policy "Admins delete site media" on storage.objects for delete to authenticated using (bucket_id = 'site-media' and public.is_admin());
