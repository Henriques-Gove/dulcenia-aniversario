# Dulcénia — versão 2

## Incluído
- Site responsivo para telemóveis, iPhone e Android.
- Abertura cinematográfica com fogos (ativados pelo visitante).
- Música opcional, sem reprodução automática.
- Mural de vídeos e cartas individuais carregados do Supabase.
- Carta especial com códigos de utilização única validados no servidor.
- Área de mensagem de voz no encerramento.

## Arquitetura
Frontend: Render Static Site. Dados e ficheiros: Supabase Database + Storage. Validação da carta: Supabase Edge Function + função SQL atómica. Gestão inicial: painel Supabase; painel personalizado fica para uma fase posterior.

## Configuração inicial
1. Cria um projeto Supabase e executa `supabase/schema.sql` no SQL Editor.
2. Em Project Settings > API, copia Project URL e anon/public key para `config.js`.
3. Insere o título e o texto da carta em `private_letter` pelo painel/SQL Editor do Supabase. Não há política de leitura pública para esta tabela.
4. Insere cada código no SQL Editor privado com: `insert into public.one_time_codes(code_hash) values (crypt(upper('O-CODIGO'),gen_salt('bf')));` Repete para cada código. Não guardes códigos no GitHub.
5. Publica a Edge Function `open-special-letter` no Supabase. O ambiente Supabase fornece `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
6. Adiciona linhas em `public_content`: `content_type=video` com `media_url` e opcionalmente `poster_url`; `content_type=letter` com `body` e `author`.
7. Carrega áudio/vídeos/fotografias para o bucket `dulcenia-media`. Para o áudio, cria/atualiza `site_settings` com `setting_key=voice_message` e `setting_value=URL_PUBLICO_DO_AUDIO`.
8. No Render, cria Static Site ligado ao GitHub. Build Command vazio; Publish Directory `.`; Root Directory vazio.

## Segurança
- Nunca publiques a `service_role` key.
- Nunca coloques o texto da carta privada, códigos reais ou credenciais secretas no HTML, JavaScript ou GitHub.
- A operação SQL consome o código numa atualização atómica; um código já usado não volta a funcionar.
- Código único não impede capturas de ecrã ou cópias depois de abrir a carta.
- A chave anon é pública; a proteção depende das políticas RLS e da função server-side.
- Antes de partilhar o QR, testa um código e tenta reutilizá-lo para confirmar que falha.

## Ainda falta inserir
Fotografias, vídeos reais, cartas dos convidados, áudio final, carta privada e música autorizada em `assets/music.mp3`.
