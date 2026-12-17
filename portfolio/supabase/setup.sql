-- ============================================================================
-- Supabase setup for the portfolio certificate manager.
-- Run once in: Supabase Dashboard → SQL Editor.
-- BEFORE running: replace  you@example.com  (3 places) with YOUR admin email.
-- ============================================================================

-- 1) Table ------------------------------------------------------------------
create table if not exists public.certificates (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  issuer       text not null,
  category     text not null,
  issue_date   date not null,
  description  text default '',
  file_path    text,                       -- path inside the private bucket
  file_type    text check (file_type in ('pdf','image')),
  is_published boolean not null default false,
  created_at   timestamptz not null default now()
);

-- 2) Row Level Security -------------------------------------------------------
alter table public.certificates enable row level security;

drop policy if exists "public reads published" on public.certificates;
create policy "public reads published" on public.certificates
  for select to anon, authenticated
  using (is_published = true);

drop policy if exists "admin full access" on public.certificates;
create policy "admin full access" on public.certificates
  for all to authenticated
  using      ((auth.jwt() ->> 'email') = 'you@example.com')
  with check ((auth.jwt() ->> 'email') = 'you@example.com');

-- 3) Private storage bucket -----------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('certificates', 'certificates', false, 10485760,
        array['application/pdf','image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;

-- Visitors may only create signed URLs for files of PUBLISHED certificates
drop policy if exists "public reads published files" on storage.objects;
create policy "public reads published files" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'certificates' and exists (
    select 1 from public.certificates c where c.file_path = storage.objects.name and c.is_published));

-- Only the admin can upload / change / delete files (and read drafts)
drop policy if exists "admin manages files" on storage.objects;
create policy "admin manages files" on storage.objects
  for all to authenticated
  using      (bucket_id = 'certificates' and (auth.jwt() ->> 'email') = 'you@example.com')
  with check (bucket_id = 'certificates' and (auth.jwt() ->> 'email') = 'you@example.com');

-- 4) Then in Dashboard:
--    Authentication → Users → "Add user" (your email + password, auto-confirm)
--    Authentication → Providers → Email → turn OFF "Allow new users to sign up"
