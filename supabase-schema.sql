-- Enable UUID helper extension
create extension if not exists "pgcrypto";

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  subscribed_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.contacts enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Insert policies (for anon authenticated frontend usage)
drop policy if exists "Allow insert contacts" on public.contacts;
create policy "Allow insert contacts"
on public.contacts for insert
to anon, authenticated
with check (true);

drop policy if exists "Allow insert subscribers" on public.newsletter_subscribers;
create policy "Allow insert subscribers"
on public.newsletter_subscribers for insert
to anon, authenticated
with check (true);
