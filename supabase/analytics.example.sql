-- ============================================================
-- DULCÉNIA · VISITAS, EVENTOS E RESPOSTAS
-- ------------------------------------------------------------
-- Executa este bloco no SQL Editor do Supabase.
-- As tabelas ficam sem acesso público. Só a função
-- admin_dashboard(p_password), com a palavra-passe certa,
-- devolve os dados para a página admin.html.
--
-- Este é o exemplo público: substitui SENHA_FORTE_AQUI por uma palavra-passe forte.
-- A versão com a palavra-passe real é supabase/analytics.sql (ignorada pelo Git).
-- ============================================================

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
set search_path = public, extensions;

-- ------------------------------------------------------------
-- 1. Tabelas
-- ------------------------------------------------------------
create table if not exists public.visitors (
  id uuid primary key,
  name text not null,
  role text not null default 'guest' check (role in ('guest', 'dulcenia')),
  visits integer not null default 1,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  visitor_id uuid references public.visitors (id) on delete set null,
  name text not null default '',
  type text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists events_created_idx on public.events (created_at desc);
create index if not exists events_type_idx on public.events (type);
create index if not exists events_visitor_idx on public.events (visitor_id);

create table if not exists public.guest_replies (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid references public.visitors (id) on delete set null,
  name text not null default '',
  message text not null default '',
  audio_path text,
  created_at timestamptz not null default now()
);

create index if not exists guest_replies_created_idx on public.guest_replies (created_at desc);

create table if not exists public.admin_config (
  id boolean primary key default true check (id = true),
  password_hash text not null,
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 2. Sem acesso direto às tabelas
-- ------------------------------------------------------------
alter table public.visitors enable row level security;
alter table public.events enable row level security;
alter table public.guest_replies enable row level security;
alter table public.admin_config enable row level security;

revoke all on public.visitors from anon, authenticated;
revoke all on public.events from anon, authenticated;
revoke all on public.guest_replies from anon, authenticated;
revoke all on public.admin_config from anon, authenticated;
revoke all on sequence public.events_id_seq from anon, authenticated;

-- ------------------------------------------------------------
-- 3. Registar visitante (chamado ao entrar no site)
-- ------------------------------------------------------------
create or replace function public.register_visitor(
  p_id uuid,
  p_name text,
  p_role text default 'guest'
)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_name text := left(coalesce(nullif(trim(p_name), ''), 'Visitante'), 60);
  v_key text := lower(translate(trim(v_name), 'ÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇáàâãäéèêëíìîïóòôõöúùûüç', 'AAAAAEEEEIIIIOOOOOUUUUCaaaaaeeeeiiiiooooouuuuc'));
  v_role text := case
    when v_key in ('dulcenia', 'dona dulcenia') then 'dulcenia'
    else 'guest'
  end;
begin
  if p_id is null then
    raise exception 'Falta o identificador do visitante.';
  end if;

  insert into public.visitors as v (id, name, role, visits, first_seen, last_seen)
  values (p_id, v_name, v_role, 1, now(), now())
  on conflict (id) do update
    set name = excluded.name,
        role = excluded.role,
        last_seen = now(),
        visits = v.visits + 1;
end;
$$;

-- ------------------------------------------------------------
-- 4. Registar evento (visita, código, carta, áudio, resposta)
-- ------------------------------------------------------------
create or replace function public.log_event(
  p_visitor_id uuid,
  p_name text,
  p_type text,
  p_detail jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_type text := left(coalesce(nullif(trim(p_type), ''), 'evento'), 60);
begin
  if p_visitor_id is null then
    return;
  end if;

  insert into public.events (visitor_id, name, type, detail)
  values (
    p_visitor_id,
    left(coalesce(p_name, ''), 60),
    v_type,
    case when jsonb_typeof(p_detail) = 'object' then p_detail else '{}'::jsonb end
  );

  update public.visitors
  set last_seen = now()
  where id = p_visitor_id;
end;
$$;

-- ------------------------------------------------------------
-- 5. Guardar resposta (texto e/ou caminho do áudio)
-- ------------------------------------------------------------
create or replace function public.submit_reply(
  p_visitor_id uuid,
  p_name text,
  p_message text default '',
  p_audio_path text default null
)
returns uuid
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_id uuid;
  v_message text := left(coalesce(p_message, ''), 3000);
  v_audio text := nullif(trim(coalesce(p_audio_path, '')), '');
begin
  if p_visitor_id is null then
    raise exception 'Falta identificar quem responde.';
  end if;
  if v_message = '' and v_audio is null then
    raise exception 'A resposta está vazia.';
  end if;
  if v_audio is not null and v_audio !~ '^[0-9a-fA-F-]{36}/[0-9a-fA-F-]{36}\.(webm|ogg|mp4|m4a|mp3|wav|aac|opus)$' then
    raise exception 'Caminho de áudio inválido.';
  end if;

  insert into public.guest_replies (visitor_id, name, message, audio_path)
  values (p_visitor_id, left(coalesce(p_name, ''), 60), v_message, v_audio)
  returning id into v_id;

  insert into public.events (visitor_id, name, type, detail)
  values (
    p_visitor_id,
    left(coalesce(p_name, ''), 60),
    'reply_sent',
    jsonb_build_object('has_text', v_message <> '', 'has_audio', v_audio is not null)
  );

  return v_id;
end;
$$;

-- ------------------------------------------------------------
-- 6. Painel privado: devolve tudo só com a palavra-passe certa
-- ------------------------------------------------------------
create or replace function public.admin_dashboard(p_password text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_ok boolean := false;
  v_result jsonb;
begin
  select crypt(coalesce(p_password, ''), password_hash) = password_hash
  into v_ok
  from public.admin_config
  where id = true;

  if v_ok is not true then
    perform pg_sleep(0.4);
    raise exception 'Palavra-passe incorreta.' using errcode = '28000';
  end if;

  select jsonb_build_object(
    'ok', true,
    'generated_at', now(),
    'summary', jsonb_build_object(
      'visitors', (select count(*) from public.visitors),
      'visits', coalesce((select sum(visits) from public.visitors), 0),
      'dulcenia_visits', coalesce((select sum(visits) from public.visitors where role = 'dulcenia'), 0),
      'codes_ok', (select count(*) from public.events where type = 'code_success'),
      'codes_fail', (select count(*) from public.events where type = 'code_fail'),
      'letters', (select count(*) from public.events where type = 'letter_open'),
      'audio_plays', (select count(*) from public.events where type = 'audio_play'),
      'replies', (select count(*) from public.guest_replies)
    ),
    'visitors', coalesce((
      select jsonb_agg(item order by item->>'last_seen' desc)
      from (
        select jsonb_build_object(
          'id', v.id,
          'name', v.name,
          'role', v.role,
          'visits', v.visits,
          'first_seen', v.first_seen,
          'last_seen', v.last_seen,
          'letters', (select count(*) from public.events e where e.visitor_id = v.id and e.type = 'letter_open'),
          'audio_plays', (select count(*) from public.events e where e.visitor_id = v.id and e.type = 'audio_play'),
          'replies', (select count(*) from public.guest_replies r where r.visitor_id = v.id)
        ) as item
        from public.visitors v
      ) rows
    ), '[]'::jsonb),
    'events', coalesce((
      select jsonb_agg(item order by item->>'created_at' desc)
      from (
        select jsonb_build_object(
          'created_at', e.created_at,
          'name', e.name,
          'type', e.type,
          'detail', e.detail
        ) as item
        from public.events e
        order by e.created_at desc
        limit 400
      ) rows
    ), '[]'::jsonb),
    'replies', coalesce((
      select jsonb_agg(item order by item->>'created_at' desc)
      from (
        select jsonb_build_object(
          'created_at', r.created_at,
          'name', r.name,
          'message', r.message,
          'audio_path', r.audio_path
        ) as item
        from public.guest_replies r
        order by r.created_at desc
        limit 200
      ) rows
    ), '[]'::jsonb)
  ) into v_result;

  return v_result;
end;
$$;

-- ------------------------------------------------------------
-- 7. Permissões das funções
-- ------------------------------------------------------------
grant execute on function public.register_visitor(uuid, text, text) to anon, authenticated;
grant execute on function public.log_event(uuid, text, text, jsonb) to anon, authenticated;
grant execute on function public.submit_reply(uuid, text, text, text) to anon, authenticated;
grant execute on function public.admin_dashboard(text) to anon, authenticated;

-- ------------------------------------------------------------
-- 8. Bucket das respostas em áudio
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'respostas',
  'respostas',
  true,
  52428800,
  array['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav', 'audio/x-m4a', 'audio/aac', 'audio/opus']
)
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "respostas upload publico" on storage.objects;
create policy "respostas upload publico"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'respostas');

-- ------------------------------------------------------------
-- 9. Palavra-passe do painel
-- ------------------------------------------------------------
insert into public.admin_config (id, password_hash, updated_at)
values (true, crypt('SENHA_FORTE_AQUI', gen_salt('bf')), now())
on conflict (id) do update
  set password_hash = excluded.password_hash,
      updated_at = now();

-- Confirmação rápida (não mostra a palavra-passe nem o hash).
select
  (select count(*) from public.visitors) as visitantes,
  (select count(*) from public.events) as eventos,
  (select count(*) from public.guest_replies) as respostas,
  exists(select 1 from public.admin_config where id = true) as painel_configurado;
