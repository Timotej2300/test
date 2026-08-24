alter table articles add column if not exists helpful_yes integer not null default 0;
alter table articles add column if not exists helpful_no integer not null default 0;

create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists article_tags (
  article_id uuid not null references articles(id) on delete cascade,
  tag_id uuid not null references tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

create table if not exists article_revisions (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references articles(id) on delete cascade,
  title text not null,
  description text,
  content text not null,
  edited_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_article_tags_tag on article_tags(tag_id);
create index if not exists idx_article_revisions_article on article_revisions(article_id, created_at desc);

alter table tags enable row level security;
alter table article_tags enable row level security;
alter table article_revisions enable row level security;

create policy "public_read_tags" on tags for select using (true);
create policy "admin_write_tags" on tags for insert with check (is_admin());
create policy "admin_update_tags" on tags for update using (is_admin());
create policy "admin_delete_tags" on tags for delete using (is_admin());

create policy "public_read_article_tags" on article_tags for select using (true);
create policy "admin_write_article_tags" on article_tags for insert with check (is_admin());
create policy "admin_delete_article_tags" on article_tags for delete using (is_admin());

create policy "admin_read_revisions" on article_revisions for select using (is_admin());
create policy "admin_write_revisions" on article_revisions for insert with check (is_admin());

create or replace function increment_article_rating(p_article_id uuid, p_helpful boolean)
returns void as $$
begin
  if p_helpful then
    update articles set helpful_yes = helpful_yes + 1 where id = p_article_id;
  else
    update articles set helpful_no = helpful_no + 1 where id = p_article_id;
  end if;
end;
$$ language plpgsql security definer;

grant execute on function increment_article_rating(uuid, boolean) to anon, authenticated;

insert into storage.buckets (id, name, public)
values ('wiki-images', 'wiki-images', true)
on conflict (id) do nothing;

create policy "public_read_wiki_images" on storage.objects
  for select using (bucket_id = 'wiki-images');

create policy "admin_upload_wiki_images" on storage.objects
  for insert with check (bucket_id = 'wiki-images' and is_admin());

create policy "admin_update_wiki_images" on storage.objects
  for update using (bucket_id = 'wiki-images' and is_admin());

create policy "admin_delete_wiki_images" on storage.objects
  for delete using (bucket_id = 'wiki-images' and is_admin());
