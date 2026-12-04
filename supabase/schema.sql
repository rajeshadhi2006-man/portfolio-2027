-- ============================================================================
-- Portfolio Supabase Schema + Storage Setup
-- Run this in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Contact Messages table (stores inquiries from the Contact form)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  email text not null check (char_length(trim(email)) > 2),
  message text not null check (char_length(trim(message)) > 0),
  source text not null default 'portfolio_web',
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Allow visitors to submit inquiries (INSERT only; public SELECT stays blocked)
drop policy if exists "allow_public_contact_insert" on public.contact_messages;
create policy "allow_public_contact_insert"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

-- Allow authenticated dashboard/admin reads
drop policy if exists "allow_authenticated_contact_read" on public.contact_messages;
create policy "allow_authenticated_contact_read"
  on public.contact_messages
  for select
  to authenticated
  using (true);

-- 2. Projects table (optional CMS storage for portfolio projects)
create table if not exists public.portfolio_projects (
  id text primary key,
  title text not null,
  category text not null,
  short_desc text not null,
  abstract_points jsonb not null default '[]'::jsonb,
  stack jsonb not null default '[]'::jsonb,
  visual_type text not null default 'security',
  image_path text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.portfolio_projects enable row level security;

drop policy if exists "allow_public_projects_read" on public.portfolio_projects;
create policy "allow_public_projects_read"
  on public.portfolio_projects
  for select
  to anon, authenticated
  using (true);

-- 3. Courses & Certifications table
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'CERTIFICATION',
  has_credential boolean not null default true,
  status text not null default 'COMPLETED',
  title text not null,
  issuer text not null,
  year text not null,
  summary text not null,
  credential_label text,
  credential_id text,
  credential_url text,
  certificate_file_path text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.certifications add column if not exists has_credential boolean not null default true;
alter table public.certifications add column if not exists credential_label text;
alter table public.certifications add column if not exists credential_id text;
alter table public.certifications add column if not exists credential_url text;

alter table public.certifications enable row level security;

drop policy if exists "allow_public_certifications_read" on public.certifications;
create policy "allow_public_certifications_read"
  on public.certifications
  for select
  to anon, authenticated
  using (true);

-- 4. Storage Bucket ("portfolio-assets") for portrait, project media, & certificates
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-assets',
  'portfolio-assets',
  true,
  10485760,
  array['image/png', 'image/jpeg', 'image/webp', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read access for files inside portfolio-assets
drop policy if exists "allow_public_portfolio_assets_read" on storage.objects;
create policy "allow_public_portfolio_assets_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');

-- Authenticated upload/update/delete inside portfolio-assets
drop policy if exists "allow_authenticated_portfolio_assets_write" on storage.objects;
create policy "allow_authenticated_portfolio_assets_write"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'portfolio-assets')
  with check (bucket_id = 'portfolio-assets');
