-- ============================================================
-- DULCÉNIA · CARTA RESERVADA + CÓDIGOS DE USO ÚNICO (EXEMPLO)
-- ------------------------------------------------------------
-- Este é o modelo seguro para o repositório público.
-- Copia este ficheiro para supabase/codigos-carta-reservada.sql
-- e substitui a lista `codes` pelos códigos reais. O ficheiro
-- preenchido é ignorado pelo Git e nunca deve ser publicado.
--
-- Antes de executar, insere/atualiza a carta privada em
-- public.private_letter. O bloco de verificação no fim impede
-- que os códigos sejam criados sem uma carta válida.
--
-- Regra de normalização igual à do site:
--   upper(trim(codigo))
--   se length < 8 → acrescenta -DULCENIA
-- Exemplo: codigo → CODIGO-DULCENIA
--
-- Os códigos são guardados apenas como hash bcrypt. Este script
-- não precisa da service_role: corre no SQL Editor do Supabase.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. Carta privada (uma única linha)
-- ------------------------------------------------------------
-- A carta reservada é a imagem manuscrita em
-- assets/carta-reservada.enc, guardada cifrada com AES-GCM.
-- O campo body guarda apenas a chave, no formato:
--
--   aes-gcm:<chave-base64url>
--
-- A chave nunca é publicada no repositório. A Edge Function só a
-- devolve depois de validar um código de uso único. Exemplo:
--
-- insert into public.private_letter (id, title, body)
-- values (
--   true,
--   'A mensagem que estava à tua espera',
--   'aes-gcm:SUBSTITUI_PELA_CHAVE_PRIVADA'
-- )
-- on conflict (id) do update
--   set title = excluded.title,
--       body  = excluded.body;
--
-- Para juntar uma mensagem de voz, acrescenta uma segunda linha:
--
--   aes-gcm:<chave-base64url>
--   audio:https://.../Áudio%20secreto/ficheiro.mp3
--
-- O leitor de áudio só aparece depois de um código válido.

-- ------------------------------------------------------------
-- 2. Códigos de uso único
-- ------------------------------------------------------------
-- Substitui os valores de exemplo pelos códigos reais.
do $$
begin
  if not exists (select 1 from public.private_letter where id = true) then
    raise exception
      'A carta privada ainda não existe. Insere primeiro a carta em private_letter.';
  end if;
end $$;

do $$
declare
  raw_code text;
  normalized text;
begin
  foreach raw_code in array array[
    'CODIGO-1',
    'CODIGO-2',
    'CODIGO-3'
  ] loop
    normalized := upper(trim(raw_code));

    -- Mesma regra do site: códigos com menos de 8 caracteres
    -- recebem o sufixo fixo -DULCENIA.
    if length(normalized) < 8 then
      normalized := normalized || '-DULCENIA';
    end if;

    if not exists (
      select 1
        from public.one_time_codes c
       where c.code_hash = crypt(normalized, c.code_hash)
    ) then
      insert into public.one_time_codes (code_hash)
      values (crypt(normalized, gen_salt('bf')));
    end if;
  end loop;
end $$;

-- ------------------------------------------------------------
-- 3. Verificação final
-- ------------------------------------------------------------
do $$
begin
  if (select count(*) from public.one_time_codes) = 0 then
    raise exception
      'Não foi criado nenhum código. Verifica a tabela one_time_codes.';
  end if;
end $$;

-- ------------------------------------------------------------
-- 4. Como testar
-- ------------------------------------------------------------
-- 1. Abre o site e vai a "Mensagem codificada".
-- 2. Escreve um dos códigos reais.
-- 3. A carta deve abrir com o suspense e os fogos.
-- 4. Tenta outra vez com o mesmo código: tem de falhar.
--
-- Para voltares a testar um código já usado, cria um código novo
-- ou repõe consumed_at apenas no SQL Editor privado.
