create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  image text,
  sort_order integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete cascade,
  title text not null,
  slug text not null,
  description text,
  content text not null default '',
  icon text,
  image text,
  author_id uuid references profiles(id) on delete set null,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, slug)
);

create table if not exists site_settings (
  id integer primary key default 1,
  site_name text not null default 'NationCraft Wiki',
  description text,
  server_ip text,
  discord_url text,
  website_url text,
  logo_url text,
  favicon_url text,
  seo_title text,
  seo_description text,
  maintenance_mode boolean not null default false,
  default_theme text not null default 'system' check (default_theme in ('light','dark','system')),
  constraint single_row check (id = 1)
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  created_at timestamptz not null default now()
);

insert into site_settings (id, site_name, description, server_ip, discord_url, website_url)
values (1, 'NationCraft Wiki', 'Oficiální znalostní báze serveru NationCraft.', 'play.nationcraft.cz', 'https://discord.gg/nationcraft', 'https://nationcraft.cz')
on conflict (id) do nothing;

create index if not exists idx_articles_category on articles(category_id);
create index if not exists idx_articles_published on articles(published);
create index if not exists idx_articles_slug on articles(slug);
create index if not exists idx_categories_slug on categories(slug);
create index if not exists idx_categories_visible on categories(visible);
create index if not exists idx_audit_logs_created on audit_logs(created_at desc);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_categories_updated on categories;
create trigger trg_categories_updated before update on categories
for each row execute function set_updated_at();

drop trigger if exists trg_articles_updated on articles;
create trigger trg_articles_updated before update on articles
for each row execute function set_updated_at();

drop trigger if exists trg_profiles_updated on profiles;
create trigger trg_profiles_updated before update on profiles
for each row execute function set_updated_at();

create or replace function is_admin()
returns boolean as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer stable;

create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, email, role)
  values (new.id, new.email, 'admin')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function handle_new_user();

alter table categories enable row level security;
alter table articles enable row level security;
alter table profiles enable row level security;
alter table site_settings enable row level security;
alter table audit_logs enable row level security;

create policy "public_read_visible_categories" on categories
  for select using (visible = true or is_admin());

create policy "admin_write_categories" on categories
  for insert with check (is_admin());
create policy "admin_update_categories" on categories
  for update using (is_admin());
create policy "admin_delete_categories" on categories
  for delete using (is_admin());

create policy "public_read_published_articles" on articles
  for select using (published = true or is_admin());

create policy "admin_write_articles" on articles
  for insert with check (is_admin());
create policy "admin_update_articles" on articles
  for update using (is_admin());
create policy "admin_delete_articles" on articles
  for delete using (is_admin());

create policy "admin_read_profiles" on profiles
  for select using (is_admin());
create policy "admin_update_profiles" on profiles
  for update using (is_admin());

create policy "public_read_settings" on site_settings
  for select using (true);
create policy "admin_update_settings" on site_settings
  for update using (is_admin());

create policy "admin_read_audit_logs" on audit_logs
  for select using (is_admin());
create policy "admin_insert_audit_logs" on audit_logs
  for insert with check (is_admin());
