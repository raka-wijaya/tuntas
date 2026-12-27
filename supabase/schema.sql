-- Jalankan skrip ini di SQL Editor pada dashboard Supabase Anda

create table if not exists public.categories (
  id text primary key,
  name text not null,
  color text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id text primary key,
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  category_id text references public.categories(id) on delete set null,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  due_date date,
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Kategori awal
insert into public.categories (id, name, color) values
  ('pribadi', 'Pribadi', '#6d28d9'),
  ('kuliah', 'Kuliah', '#0284c7'),
  ('pekerjaan', 'Pekerjaan', '#059669')
on conflict (id) do nothing;

-- Aktifkan Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.tasks enable row level security;

-- Kebijakan akses untuk prototipe tanpa login (izinkan baca/tulis publik)
-- Catatan: Jika nanti menambahkan Supabase Auth, ganti kebijakan ini dengan `auth.uid() = user_id`.
drop policy if exists "Public access categories" on public.categories;
create policy "Public access categories"
  on public.categories
  for all
  using (true)
  with check (true);

drop policy if exists "Public access tasks" on public.tasks;
create policy "Public access tasks"
  on public.tasks
  for all
  using (true)
  with check (true);
