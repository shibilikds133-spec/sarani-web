-- Sarani Online Portal initial schema.

create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('admin', 'editor', 'user')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.issues (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  description text,
  cover_image_url text,
  issue_number int unique,
  is_published boolean default false,
  published_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  slug text unique not null,
  description text,
  color text,
  created_at timestamptz default now()
);

create table if not exists public.articles (
  id uuid primary key default uuid_generate_v4(),
  issue_id uuid references public.issues(id) on delete set null,
  title text not null,
  slug text unique not null,
  excerpt text,
  content jsonb,
  cover_image_url text,
  author_name text not null default 'Sarani',
  author_image_url text,
  is_published boolean default false,
  is_featured boolean default false,
  read_time_minutes int default 5,
  sort_order int default 0,
  published_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.article_categories (
  article_id uuid references public.articles(id) on delete cascade,
  category_id uuid references public.categories(id) on delete cascade,
  primary key (article_id, category_id)
);

create table if not exists public.tags (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  slug text unique not null
);

create table if not exists public.article_tags (
  article_id uuid references public.articles(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

create table if not exists public.media (
  id uuid primary key default uuid_generate_v4(),
  bucket text not null,
  file_path text not null,
  public_url text not null,
  file_name text,
  file_size int,
  mime_type text,
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

create table if not exists public.settings (
  key text primary key,
  value text,
  updated_at timestamptz default now()
);

create index if not exists articles_issue_id_idx on public.articles(issue_id);
create index if not exists articles_is_published_idx on public.articles(is_published);
create index if not exists articles_slug_idx on public.articles(slug);
create index if not exists issues_slug_idx on public.issues(slug);
create index if not exists issues_is_published_idx on public.issues(is_published);
create index if not exists article_categories_category_id_idx on public.article_categories(category_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists issues_set_updated_at on public.issues;
create trigger issues_set_updated_at
before update on public.issues
for each row execute function public.set_updated_at();

drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at
before update on public.articles
for each row execute function public.set_updated_at();

drop trigger if exists settings_set_updated_at on public.settings;
create trigger settings_set_updated_at
before update on public.settings
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.issues enable row level security;
alter table public.articles enable row level security;
alter table public.categories enable row level security;
alter table public.article_categories enable row level security;
alter table public.tags enable row level security;
alter table public.article_tags enable row level security;
alter table public.media enable row level security;
alter table public.settings enable row level security;

create policy "User reads own profile"
  on public.profiles for select
  using (id = auth.uid());

create policy "Admin reads all profiles"
  on public.profiles for select
  using (public.is_admin());

create policy "Admin manages profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read published issues"
  on public.issues for select
  using (is_published = true);

create policy "Admin full access issues"
  on public.issues for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read published articles"
  on public.articles for select
  using (is_published = true);

create policy "Admin full access articles"
  on public.articles for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read categories"
  on public.categories for select
  using (true);

create policy "Admin manage categories"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read article_categories"
  on public.article_categories for select
  using (true);

create policy "Admin manage article_categories"
  on public.article_categories for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read tags"
  on public.tags for select
  using (true);

create policy "Admin manage tags"
  on public.tags for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read article_tags"
  on public.article_tags for select
  using (true);

create policy "Admin manage article_tags"
  on public.article_tags for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage media"
  on public.media for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage settings"
  on public.settings for all
  using (public.is_admin())
  with check (public.is_admin());

insert into storage.buckets (id, name, public)
values
  ('issue-covers', 'issue-covers', true),
  ('article-covers', 'article-covers', true),
  ('editor-images', 'editor-images', true),
  ('author-avatars', 'author-avatars', true),
  ('pdfs', 'pdfs', false)
on conflict (id) do update set
  public = excluded.public;

create policy "Public read issue-covers"
  on storage.objects for select
  using (bucket_id = 'issue-covers');

create policy "Public read article-covers"
  on storage.objects for select
  using (bucket_id = 'article-covers');

create policy "Public read editor-images"
  on storage.objects for select
  using (bucket_id = 'editor-images');

create policy "Public read author-avatars"
  on storage.objects for select
  using (bucket_id = 'author-avatars');

create policy "Admin upload storage objects"
  on storage.objects for insert
  with check (public.is_admin());

create policy "Admin update storage objects"
  on storage.objects for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete storage objects"
  on storage.objects for delete
  using (public.is_admin());
