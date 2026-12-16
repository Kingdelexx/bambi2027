-- Bambi2027 Traditional Wedding Database Schema
-- Run this in your Supabase SQL Editor or via Supabase CLI migrations.

-- Enable pgcrypto if not already enabled
create extension if not exists pgcrypto;

-- 1. RSVPs Table
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  phone text not null check (char_length(trim(phone)) >= 7),
  normalized_phone text generated always as (regexp_replace(phone, '[^0-9]', '', 'g')) stored,
  guests_count integer not null default 1 check (guests_count >= 1 and guests_count <= 20),
  attendance_status text not null check (attendance_status in ('attending', 'declined')),
  message text,
  created_at timestamptz not null default now()
);

-- Prevent accidental duplicate RSVP submissions using normalized phone number
create unique index if not exists rsvps_normalized_phone_unique_idx
  on public.rsvps (normalized_phone);

alter table public.rsvps enable row level security;

-- Public guests can ONLY submit RSVPs; they cannot read other guests' data
create policy "Allow public RSVP insert"
  on public.rsvps
  for insert
  to anon, authenticated
  with check (true);

-- Authenticated administrators (the couple) can view, update, and delete RSVPs
create policy "Allow authenticated admin select on rsvps"
  on public.rsvps
  for select
  to authenticated
  using (true);

create policy "Allow authenticated admin update on rsvps"
  on public.rsvps
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Allow authenticated admin delete on rsvps"
  on public.rsvps
  for delete
  to authenticated
  using (true);


-- 2. Guest Wishes Table (Moderated before public display)
create table if not exists public.guest_wishes (
  id uuid primary key default gen_random_uuid(),
  author_name text not null check (char_length(trim(author_name)) >= 2),
  message text not null check (char_length(trim(message)) >= 3 and char_length(message) <= 600),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.guest_wishes enable row level security;

-- Public guests can submit wishes, always starting unapproved for moderation
create policy "Allow public guest wish insert"
  on public.guest_wishes
  for insert
  to anon, authenticated
  with check (is_approved = false);

-- Public guests can only read approved wishes (no private RSVP info exposed)
create policy "Allow public read of approved wishes"
  on public.guest_wishes
  for select
  to anon, authenticated
  using (is_approved = true);

-- Authenticated administrators can read all wishes, approve/unapprove, or delete
create policy "Allow authenticated admin select all wishes"
  on public.guest_wishes
  for select
  to authenticated
  using (true);

create policy "Allow authenticated admin update wishes"
  on public.guest_wishes
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Allow authenticated admin delete wishes"
  on public.guest_wishes
  for delete
  to authenticated
  using (true);
