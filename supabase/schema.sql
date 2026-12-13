-- FMListing submissions / review queues
-- Run once in the Supabase SQL editor for the fmlisting project.

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('listing', 'post', 'claim', 'contact', 'review')),
  payload jsonb not null,
  email text,
  status text not null default 'pending'
    check (status in ('pending', 'auto-denied', 'in-review', 'approved', 'denied')),
  ai_check_result text,
  ai_reason text,
  reviewed_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists submissions_status_idx on public.submissions (status, created_at desc);
create index if not exists submissions_type_idx on public.submissions (type, created_at desc);

-- Row Level Security on, no public policies:
-- only the service role (used by the site's API routes) can read/write.
alter table public.submissions enable row level security;
