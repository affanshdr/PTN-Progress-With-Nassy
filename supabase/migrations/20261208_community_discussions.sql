-- ============================================================================
-- Komunitas & Diskusi (Postingan Diskusi + Komentar Balasan)
-- Aman dijalankan ulang (idempotent) di Supabase SQL Editor.
-- ============================================================================

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_id uuid references public.community_posts(id) on delete cascade,
  topic text not null default 'Umum' check (
    topic in ('Umum', 'PK', 'PM', 'PU', 'PPU', 'LBI', 'LBE', 'PBM')
  ),
  content text not null check (char_length(trim(content)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists idx_community_posts_parent_created
  on public.community_posts(parent_id, created_at desc);

create index if not exists idx_community_posts_user_id
  on public.community_posts(user_id);

alter table public.community_posts enable row level security;

revoke all on public.community_posts from anon;
grant select, insert, delete on public.community_posts to authenticated;

drop policy if exists "Community posts readable by authenticated users" on public.community_posts;
create policy "Community posts readable by authenticated users"
  on public.community_posts for select
  to authenticated
  using (true);

drop policy if exists "Users can create own community posts" on public.community_posts;
create policy "Users can create own community posts"
  on public.community_posts for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own community posts" on public.community_posts;
create policy "Users can delete own community posts"
  on public.community_posts for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Seed 2 diskusi awal jika tabel masih kosong dan sudah ada user terdaftar
do $$
declare
  v_first_user uuid;
  v_second_user uuid;
  v_post_1 uuid;
begin
  if exists (select 1 from public.community_posts) then
    return;
  end if;

  select id into v_first_user
  from public.profiles
  order by created_at asc
  limit 1;

  if v_first_user is null then
    return;
  end if;

  select id into v_second_user
  from public.profiles
  where id <> v_first_user
  order by created_at asc
  limit 1;

  insert into public.community_posts (user_id, topic, content)
  values (
    v_first_user,
    'PK',
    'Teman-teman, untuk soal peluang di PK UTBK lebih sering keluar kombinasi atau kaidah pencacahan ya? Ada tips biar cepat bedainnya?'
  )
  returning id into v_post_1;

  if v_second_user is not null and v_post_1 is not null then
    insert into public.community_posts (user_id, parent_id, topic, content)
    values (
      v_second_user,
      v_post_1,
      'PK',
      'Biasanya kalau urutan diperhatikan pakai permutasi/filling slots, kalau cuma milih kelompok tanpa urutan pakai kombinasi. Sering-sering latihan soal paket mudah–sedang di Bank Soal membantu banget!'
    );
  end if;

  insert into public.community_posts (user_id, topic, content)
  values (
    coalesce(v_second_user, v_first_user),
    'Umum',
    'Yuk share target skor Tryout minggu ini atau subtes mana yang paling perlu ditingkatkan!'
  );
end $$;

