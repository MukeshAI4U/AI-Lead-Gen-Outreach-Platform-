-- Users table linked to Auth
create table public.users (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  credits int default 10,
  created_at timestamptz default now()
);

-- Enable RLS (Security)
alter table public.users enable row level security;
create policy "Users can view own data" on public.users
  for select using (auth.uid() = id);

-- Campaigns table
create table public.campaigns (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users on delete cascade not null,
  name text not null,
  keyword text not null,
  status text default 'active', -- active, paused, completed
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.campaigns enable row level security;
create policy "Users can view own campaigns" on public.campaigns
  for all using (auth.uid() = user_id);

-- Leads table
create table public.leads (
  id uuid default gen_random_uuid() primary key,
  campaign_id uuid references public.campaigns on delete cascade not null,
  name text,
  email text,
  phone text,
  source text,
  status text default 'new', -- new, contacted, replied
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.leads enable row level security;
create policy "Users can view own leads via campaigns" on public.leads
  for all using (
    exists (
      select 1 from public.campaigns
      where public.campaigns.id = public.leads.campaign_id
      and public.campaigns.user_id = auth.uid()
    )
  );
