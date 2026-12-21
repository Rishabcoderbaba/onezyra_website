-- ═══════════════════════════════════════════════════════════════
--  ONEZYRA database. Run once in Supabase → SQL Editor → New query.
--  Safe to run again: it only adds what is missing.
-- ═══════════════════════════════════════════════════════════════

-- ── Profiles: one row per signed-up user ─────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Products and prices (in paise: 14900 = ₹149) ────────────────
create table if not exists public.products (
  id text primary key,
  name text not null,
  kind text not null check (kind in ('section', 'bundle')),
  price_paise integer not null check (price_paise > 0),
  telegram_link text,           -- private Telegram channel/group for buyers
  active boolean not null default true,
  sort integer not null default 0
);
alter table public.products enable row level security;
drop policy if exists "products public read" on public.products;
create policy "products public read" on public.products for select using (active);

insert into public.products (id, name, kind, price_paise, sort) values
  ('earn',    'Easy to Earn Money',       'section', 14900, 1),
  ('loan',    'Loan Services',            'section', 14900, 2),
  ('courses', 'Courses & Skills',         'section', 14900, 3),
  ('jobs',    'Unique Job Opportunities', 'section', 14900, 4),
  ('all',     'All Access',               'bundle',  39900, 5)
on conflict (id) do update
  set name = excluded.name, kind = excluded.kind, price_paise = excluded.price_paise, sort = excluded.sort;

-- ── Orders: one row per Razorpay order ───────────────────────────
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  product_id text not null references public.products,
  amount_paise integer not null,
  currency text not null default 'INR',
  status text not null default 'created' check (status in ('created', 'paid', 'failed')),
  razorpay_order_id text not null unique,
  razorpay_payment_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists orders_user_idx on public.orders (user_id);
alter table public.orders enable row level security;
drop policy if exists "own orders read" on public.orders;
create policy "own orders read" on public.orders for select using (auth.uid() = user_id);
-- No insert/update policies: only the server (service role) writes orders.

-- ── Entitlements: what each user has unlocked ───────────────────
create table if not exists public.entitlements (
  user_id uuid not null references auth.users on delete cascade,
  product_id text not null references public.products,
  order_id uuid references public.orders,
  granted_at timestamptz not null default now(),
  primary key (user_id, product_id)
);
alter table public.entitlements enable row level security;
drop policy if exists "own entitlements read" on public.entitlements;
create policy "own entitlements read" on public.entitlements for select using (auth.uid() = user_id);

-- True when the signed-in user bought this section, or All Access.
create or replace function public.has_access(section text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.entitlements
    where user_id = auth.uid() and product_id in (section, 'all')
  );
$$;

-- Telegram link of a section, only for buyers.
create or replace function public.section_telegram_link(section text)
returns text language sql stable security definer set search_path = public as $$
  select telegram_link from public.products where id = section and public.has_access(section);
$$;

-- ── Content shown in the member area ────────────────────────────
-- Add rows in Supabase → Table Editor → content.
--   kind 'link'  → title + description + url (e.g. an earning app's official link)
--   kind 'text'  → title + description (a tip or instructions)
--   kind 'file'  → title + file_path inside the "content" storage bucket, e.g. loan/safe-loan-guide.pdf
create table if not exists public.content (
  id bigint generated always as identity primary key,
  section_id text not null references public.products,
  kind text not null default 'link' check (kind in ('link', 'text', 'file')),
  title text not null,
  description text,
  url text,
  file_path text,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists content_section_idx on public.content (section_id, sort);
alter table public.content enable row level security;
drop policy if exists "content for buyers" on public.content;
create policy "content for buyers" on public.content for select using (public.has_access(section_id));

-- ── Private file storage (PDFs etc.) ────────────────────────────
-- Put each file in a folder named after its section: earn/…, loan/…, courses/…, jobs/…
insert into storage.buckets (id, name, public) values ('content', 'content', false)
on conflict (id) do nothing;
drop policy if exists "buyers read files" on storage.objects;
create policy "buyers read files" on storage.objects for select
  using (bucket_id = 'content' and public.has_access((storage.foldername(name))[1]));

-- ── Tighten function access ──────────────────────────────────────
revoke execute on function public.handle_new_user() from public, anon, authenticated;
-- Access helpers only for signed-in users (they only ever answer about the caller).
revoke execute on function public.has_access(text) from public, anon;
revoke execute on function public.section_telegram_link(text) from public, anon;
grant execute on function public.has_access(text) to authenticated;
grant execute on function public.section_telegram_link(text) to authenticated;
