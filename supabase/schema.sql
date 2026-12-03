-- ============================================================
-- DULCÉNIA · ESQUEMA SUPABASE (v3)
-- Executar uma vez no SQL Editor do projeto.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. Mídia: fotos, vídeos e áudios (ficheiros no Storage)
-- ------------------------------------------------------------
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('photo','video','audio')),
  title text,
  author text,
  url text not null,
  poster_url text,
  caption text,
  sort_order integer not null default 0,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 2. Cartas dos convidados
-- ------------------------------------------------------------
create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text,
  body text not null,
  sort_order integer not null default 0,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3. Carta privada (uma única linha)
-- ------------------------------------------------------------
create table if not exists public.private_letter (
  id boolean primary key default true check (id),
  title text not null,
  body text not null
);

-- ------------------------------------------------------------
-- 4. Códigos de uso único (guardados como hash bcrypt)
-- ------------------------------------------------------------
create table if not exists public.one_time_codes (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 5. Definições públicas (ex.: voice_message)
-- ------------------------------------------------------------
create table if not exists public.site_settings (
  setting_key text primary key,
  setting_value text not null
);

-- ------------------------------------------------------------
-- RLS
-- ------------------------------------------------------------
alter table public.media enable row level security;
alter table public.letters enable row level security;
alter table public.private_letter enable row level security;
alter table public.one_time_codes enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists media_public_read on public.media;
create policy media_public_read on public.media
  for select to anon, authenticated
  using (is_public = true);

drop policy if exists letters_public_read on public.letters;
create policy letters_public_read on public.letters
  for select to anon, authenticated
  using (is_public = true);

drop policy if exists settings_public_read on public.site_settings;
create policy settings_public_read on public.site_settings
  for select to anon, authenticated
  using (setting_key in ('voice_message', 'music_url', 'music_playlist'));

-- private_letter e one_time_codes ficam sem políticas de leitura:
-- só a função security definer (service_role) lhes toca.

-- ------------------------------------------------------------
-- Permissões de tabela
-- (o RLS continua a filtrar as linhas; sem GRANT o anon recebe 401)
-- ------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select on public.media to anon, authenticated;
grant select on public.letters to anon, authenticated;
grant select on public.site_settings to anon, authenticated;

grant all on public.media to service_role;
grant all on public.letters to service_role;
grant all on public.site_settings to service_role;
grant all on public.private_letter to service_role;
grant all on public.one_time_codes to service_role;

-- Compatibilidade com a v2: se a tabela public_content existir, dá-lhe leitura
do $$
begin
  if to_regclass('public.public_content') is not null then
    grant select on public.public_content to anon, authenticated;
  end if;
end $$;

-- ------------------------------------------------------------
-- Função atómica: consome um código e devolve a carta
-- ------------------------------------------------------------
create or replace function public.redeem_dulcenia_code(p_code text)
returns table (letter_title text, letter_body text)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  used_id uuid;
begin
  if p_code is null or length(trim(p_code)) < 8 or length(trim(p_code)) > 40 then
    return;
  end if;

  update public.one_time_codes c
     set consumed_at = now()
   where c.id = (
     select c2.id
       from public.one_time_codes c2
      where c2.consumed_at is null
        and c2.code_hash = crypt(upper(trim(p_code)), c2.code_hash)
      order by c2.created_at
      limit 1
      for update skip locked
   )
  returning c.id into used_id;

  if used_id is null then
    return;
  end if;

  return query
    select p.title, p.body
      from public.private_letter p
     where p.id = true;
end;
$$;

revoke all on function public.redeem_dulcenia_code(text) from public, anon, authenticated;
grant execute on function public.redeem_dulcenia_code(text) to service_role;

-- ------------------------------------------------------------
-- Storage
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('dulcenia-media', 'dulcenia-media', true)
on conflict (id) do nothing;

-- ============================================================
-- EXEMPLOS (descomenta e edita)
-- ============================================================
-- Foto:
-- insert into public.media (kind, title, url, caption, sort_order)
-- values ('photo', 'Um dia que ficou',
--   'https://SEU-PROJETO.supabase.co/storage/v1/object/public/dulcenia-media/fotos/01.jpg',
--   'Um dia que ficou', 1);
--
-- Vídeo:
-- insert into public.media (kind, title, author, url, poster_url, sort_order)
-- values ('video', 'Parabéns, Dulcénia', 'Família',
--   'https://SEU-PROJETO.supabase.co/storage/v1/object/public/dulcenia-media/videos/familia.mp4',
--   'https://SEU-PROJETO.supabase.co/storage/v1/object/public/dulcenia-media/videos/familia.jpg', 1);
--
-- Carta de convidado:
-- insert into public.letters (title, author, body, sort_order)
-- values ('Para a Dulcénia', 'Família', 'Texto da carta...', 1);
--
-- Mensagem de voz:
-- insert into public.site_settings (setting_key, setting_value)
-- values ('voice_message',
--   'https://SEU-PROJETO.supabase.co/storage/v1/object/public/dulcenia-media/audio/voz.mp3')
-- on conflict (setting_key) do update set setting_value = excluded.setting_value;
--
-- Música de fundo:
-- insert into public.site_settings (setting_key, setting_value)
-- values ('music_url',
--   'https://SEU-PROJETO.supabase.co/storage/v1/object/public/dulcenia-media/audio/musica.mp3')
-- on conflict (setting_key) do update set setting_value = excluded.setting_value;
--
-- Carta privada (uma vez):
-- insert into public.private_letter (id, title, body)
-- values (true, 'A carta reservada', 'Texto privado...')
-- on conflict (id) do update set title = excluded.title, body = excluded.body;
--
-- Códigos (corre no SQL Editor privado, um por código):
-- insert into public.one_time_codes (code_hash)
-- values (crypt(upper('DULCENIA-2026'), gen_salt('bf')));
