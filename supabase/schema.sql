-- Sri Vaarahi Real Assets — Supabase Database Schema & RLS Policies
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard)

create extension if not exists "pgcrypto";

-- 1. Inquiries Table (Lead Capture & Site Visit Bookings)
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  project_name text not null default 'ANANTA',
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'site_visit_scheduled', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_inquiries_created_at on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;

-- Allow public visitors to submit inquiries
drop policy if exists "Allow public insert on inquiries" on public.inquiries;
create policy "Allow public insert on inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

-- Allow only authenticated associates/admins to read or update inquiries
drop policy if exists "Allow authenticated read on inquiries" on public.inquiries;
create policy "Allow authenticated read on inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

drop policy if exists "Allow authenticated update on inquiries" on public.inquiries;
create policy "Allow authenticated update on inquiries"
  on public.inquiries
  for update
  to authenticated
  using (true)
  with check (true);

-- 2. Projects Table (Optional CMS-backed projects)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null check (category in ('Open Plots', 'Luxury Villas', 'Apartments')),
  location text not null,
  approval text not null,
  extent text not null,
  price_label text not null,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Allow public read on projects" on public.projects;
create policy "Allow public read on projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);
