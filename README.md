# Dulcénia · Uma celebração (v3)

Experiência de aniversário feita do zero: um convite com suspense, abertura
cinematográfica com fogos e “HAPPY BIRTHDAY DULL” escrito letra a letra, linha
do tempo, galeria, vídeos, cartas, versículos, quiz com avanço automático, árvore
dos desejos iluminada, carta reservada com código de uso único e um finale em que
ela sopra as velas e o site se acende em azul-claro.

Sem frameworks, sem build. Só HTML, CSS e JavaScript.

---

## Estrutura

```
index.html
style.css
script.js        motores (fogos, quiz, árvore, velas, dados)
content.js       TODO o texto que podes editar
config.js        URL + chave anon do Supabase
assets/          fotos de exemplo, favicon, poster de vídeo, bolo.jpg e arvore-mask.png
supabase/
  schema.sql
  functions/open-special-letter/index.ts
```

## Modo demonstração

Enquanto `config.js` tiver os valores por preencher, o site funciona na mesma:
fotos de exemplo, uma carta local e o quiz/árvore/versículos. Só a carta
reservada e os vídeos reais precisam do Supabase.

Para ver localmente, basta abrir `index.html` no browser. (Se o browser bloquear
o `fetch`, usa um servidor local: `python -m http.server 8080`.)

---

## 1. Configurar o Supabase

1. Cria um projeto em [supabase.com](https://supabase.com).
2. **SQL Editor** → cola e corre `supabase/schema.sql`.
   O schema já inclui os `GRANT` para o role `anon` — sem eles o site recebe
   `401 permission denied` mesmo com RLS configurado.
3. **Project Settings → API**:
   - `Project URL` → `SUPABASE_URL` em `config.js`
   - `anon public` → `SUPABASE_ANON_KEY` em `config.js`

> A chave `service_role` **nunca** entra no site nem no GitHub.

## 2. Publicar a Edge Function

### Pelo dashboard (sem CLI — mais simples)

1. **Edge Functions** → **Deploy a new function** → **Via Editor**.
2. Nome: `open-special-letter`.
3. Cola o conteúdo de `supabase/functions/open-special-letter/index.ts`.
4. Nas definições da função, **desliga “Verify JWT”**.
   A função autentica pelo **código de uso único**, não por JWT — e as
   *publishable keys* novas (`sb_publishable_...`) não são JWTs.
5. **Deploy**.

### Pela CLI

```bash
supabase login
supabase link --project-ref uneeyjvzyyvyqnxzwgka
supabase functions deploy open-special-letter --no-verify-jwt
```

O Supabase injeta automaticamente `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.

> A função é pública de propósito: qualquer pessoa pode *tentar* um código, mas
> só abre a carta quem tiver um código válido e ainda não usado. Usa códigos com
> pelo menos 12 caracteres para tornar a força bruta inviável.

## 3. Carregar conteúdo

**Storage → bucket `dulcenia-media`** (público). Cria pastas `fotos/`, `videos/`,
`audio/` e faz upload. Copia o URL público de cada ficheiro.

Depois, no SQL Editor:

```sql
-- Fotos (a ordem define a galeria)
insert into public.media (kind, title, url, caption, sort_order) values
  ('photo', 'Um dia que ficou', 'https://.../fotos/01.jpg', 'Um dia que ficou', 1),
  ('photo', 'Luz de domingo',  'https://.../fotos/02.jpg', 'Luz de domingo', 2);

-- Vídeos
insert into public.media (kind, title, author, url, poster_url, sort_order) values
  ('video', 'Parabéns, Dulcénia', 'Família',
   'https://.../videos/familia.mp4', 'https://.../videos/familia.jpg', 1);

-- Cartas dos convidados
insert into public.letters (title, author, body, sort_order) values
  ('Para a Dulcénia', 'Erick', 'Texto da carta...', 1);

-- Mensagem de voz do finale
insert into public.site_settings (setting_key, setting_value) values
  ('voice_message', 'https://.../audio/voz.mp3')
on conflict (setting_key) do update set setting_value = excluded.setting_value;

-- Lista de músicas (toca em rodízio; começa numa diferente a cada visita)
insert into public.site_settings (setting_key, setting_value) values
  ('music_playlist', '["https://.../audio/Raridade.mp3", "https://.../audio/outra.mp3"]')
on conflict (setting_key) do update set setting_value = excluded.setting_value;
```

> A lista `music_playlist` precisa da política de leitura atualizada em
> `supabase/schema.sql` (setting_key in ('voice_message','music_url','music_playlist')).

## 4. Carta reservada

1. Insere a carta (uma única linha):

```sql
insert into public.private_letter (id, title, body)
values (true, 'A carta reservada', 'Texto privado...')
on conflict (id) do update set title = excluded.title, body = excluded.body;
```

2. Cria um código por pessoa, no SQL Editor privado:

```sql
insert into public.one_time_codes (code_hash)
values (crypt(upper('DULCENIA-2026'), gen_salt('bf')));
```

3. Testa o código no site e tenta reutilizá-lo — a segunda tentativa tem de falhar.

> Não guardes códigos reais no GitHub. Cada código abre a carta uma vez e fica
> marcado como usado na base de dados.

## 5. Publicar no Render

O site é 100% estático: não precisa de build nem de servidor.

1. Cria um repositório no GitHub (pode ser privado) e envia esta pasta para lá.
2. No Render: **New → Static Site** e liga o repositório.
3. Preenche:
   - **Build Command:** *(vazio)*
   - **Publish Directory:** `.`
   - **Root Directory:** *(vazio)*
4. **Create Static Site**. Em poucos minutos fica online num endereço
   `https://<nome>.onrender.com`.

O ficheiro `render.yaml` já traz esta configuração, por isso também podes usar
**New → Blueprint** e escolher o repositório.

Cada `push` para o GitHub atualiza o site. Depois de cada alteração, sobe o
número da versão nos links (`style.css?v=15`, `script.js?v=15`) para o browser
não mostrar a versão antiga.

---

## Personalizar

Tudo o que é texto está em **`content.js`**:

| Chave | O que muda |
| --- | --- |
| `intro` | bilhete manuscrito da abertura |
| `timeline` | capítulos da história |
| `photos` | fotos usadas se o Supabase estiver vazio |
| `photosExtra` | fotos novas que ainda não estão na tabela `media` (ex.: Paula e Candy) |
| `letters` | cartas de demonstração; também aceita `image` para mostrar uma carta fotografada |
| `verses` | mural de versículos |
| `quiz` | perguntas, opções, resposta correta (`answer` = índice) |
| `wishes` | os 12 desejos da árvore (`color` da folha e `ink` do texto) |
| `finale` | mensagem final e URL da voz |

Cores: variáveis no topo de `style.css` (`--gold`, `--bg`, etc.).
Música: a lista vem de `content.js` → `music.playlist` (links das músicas). O site
toca-as por ordem aleatória e troca sozinho a cada 75 segundos (ou quando a música
acaba), com uma descida e subida de volume suave para a troca não ser brusca. Se a
lista estiver vazia, usa `site_settings.music_playlist` e depois
`site_settings.music_url`.

A árvore já traz os desejos da Mãe, Pai, Larissa, Paula, Lourena, Michelle e Candy,
além de Saúde, Paz, Fé, Gratidão e Luz. As folhas estão espalhadas pela copa e
acendem luzes e estrelas de várias cores. Ao tocar numa folha, aparece só o nome
(por exemplo “Amiga Larissa”) e a mensagem — sem contadores.

A carta da Larissa já está em `letters` como imagem
(`.../cartas/Carta da Larissa.jpg`). As fotos `02Pa.jpg`, `03Pa.jpg`, `01Cd.jpg`,
`02Cd.jpg`, `03Cd.jpg` e `04Cd.jpg` estão em `photosExtra`, por isso aparecem na
galeria mesmo antes de serem inseridas na tabela `media`.

## Segurança

- `anon key` é pública; a proteção real está nas políticas RLS e na Edge Function.
- `private_letter` e `one_time_codes` não têm leitura pública.
- A função SQL consome o código numa atualização atómica (`for update skip locked`).
- Um código usado não volta a funcionar, mas não impede capturas de ecrã depois de aberta.

## Checklist antes de partilhar

- [ ] `config.js` com URL e anon key reais
- [ ] `schema.sql` executado
- [ ] Edge Function publicada
- [ ] Fotos, vídeos, cartas e voz carregados
- [ ] Carta privada e pelo menos um código criados
- [ ] Testar no telemóvel (iPhone e Android)
- [ ] Testar um código duas vezes (segunda deve falhar)
- [ ] Trocar as fotos de exemplo `assets/foto-*.svg` pelas reais
