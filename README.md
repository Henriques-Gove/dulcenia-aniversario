# Dulcénia · Uma celebração (v3)

Site de aniversário estático, feito à mão em HTML, CSS e JavaScript, sem build.
Inclui envelope com suspense, abertura cinematográfica, música contínua, história
na voz das amigas, galeria em secções, vídeos, cartas, versículos, quiz bíblico,
árvore dos desejos, mensagem codificada de uso único, bolo interativo e temas.

Produção: <https://dulcenia-aniversario.onrender.com>

---

## Estrutura

```
index.html                 estrutura e textos fixos da página
admin.html                 painel privado (visitas, códigos, respostas)
style.css                  temas, galeria, cartas, bolo e responsividade
script.js                  lógica (fogos, quiz, vídeos, música, carta reservada)
analytics.js               visitantes, eventos e respostas no Supabase
content.js                 TODO o conteúdo editável
config.js                  URL + chave pública do Supabase
assets/                    favicon, poster de vídeo, bolo, árvore
                           e carta-reservada.enc (imagem cifrada da carta)
supabase/
  schema.sql               tabelas, RLS, função de resgate e storage
  analytics.example.sql    visitas/eventos/respostas (modelo público)
  codigos-carta-reservada.example.sql  modelo seguro (os códigos reais ficam fora do Git)
  functions/open-special-letter/index.ts
render.yaml
```

## Ver localmente

```bash
python -m http.server 8123 --bind 127.0.0.1
```

Abre <http://127.0.0.1:8123/index.html>. Depois de alterares `style.css`,
`content.js` ou `script.js`, confirma com `?v=23` (ou outro número novo) para
evitar cache.

---

## O que já está pronto

- Envelope de cera com animação e abertura cinematográfica.
- Primeiro ecrã só para o **nome do visitante**; a fotografia de abertura só
  aparece depois de a pessoa entrar.
- “HAPPY BIRTHDAY DULL” escrita letra a letra, com som de teclado.
- Música automática depois do clique em **Abrir a celebração**, com troca suave
  de faixa a cada 75 segundos.
- Galeria em três secções: Dulcénia, Dulcénia com as amigas e família.
- Fotografias com lightbox e download; vídeos com miniatura da dona e download.
- Carta pública da Larissa como imagem.
- Nove versículos, quiz com 106 perguntas (12 por jogo), 15 desejos e 15 folhas.
- Mensagem codificada com códigos de uso único, suspense com emojis/fogos e
  proteção básica contra cópia/impressão.
- **Painel privado** em `admin.html` com visitas, códigos, carta, áudio e
  respostas; a Dulcénia pode responder com texto ou áudio.
- Bolo com botão **Pressione aqui**.
- Temas **Noite estrelada**, **De dia** e **Visão noturna**.
- Agradecimento final assinado “— Administrador”.

---

## Supabase

Projeto já configurado em `config.js` com a chave **publishable** (pública por
desenho). A `service_role` **nunca** entra no site, no GitHub ou neste README.

Se precisares de recriar a base:

1. **SQL Editor** → corre `supabase/schema.sql`.
2. **Storage** → bucket público `dulcenia-media` com as pastas `fotos/`,
   `videos/`, `audio/` e `cartas/`.
3. **Edge Functions** → publica `open-special-letter` e desliga **Verify JWT**
   (a autenticação é feita pelo código de uso único).

Pela CLI:

```bash
supabase login
supabase link --project-ref uneeyjvzyyvyqnxzwgka
supabase functions deploy open-special-letter --no-verify-jwt
```

---

## Carta reservada e códigos

1. A carta reservada é a **imagem manuscrita** guardada cifrada em
   `assets/carta-reservada.enc`. O campo `body` de `private_letter` guarda
   apenas a chave de decifração, no formato `aes-gcm:<chave-base64url>`. A
   imagem só é legível depois de um código válido, porque é a Edge Function
   que devolve a chave.

```sql
update public.private_letter
set body = 'aes-gcm:SUBSTITUI_PELA_CHAVE_PRIVADA'
where id = true;
```

   O ficheiro `supabase/carta-imagem.sql` (ignorado pelo Git) contém o bloco
   pronto com a chave real. A imagem cifrada pode ser publicada sem risco: sem
   a chave não é legível.

   Se quiseres juntar uma **mensagem de voz**, acrescenta uma segunda linha ao
   `body` com o URL do áudio:

```sql
update public.private_letter
set body = 'aes-gcm:SUBSTITUI_PELA_CHAVE_PRIVADA' ||
           E'\naudio:https://.../Áudio%20secreto/ficheiro.mp3'
where id = true;
```

   O leitor de áudio só aparece depois de um código válido, porque o URL viaja
   no `body` e nunca é publicado no repositório. O ficheiro em si continua no
   bucket público; quem não souber o URL não o encontra.

2. Copia `supabase/codigos-carta-reservada.example.sql` para
   `supabase/codigos-carta-reservada.sql` e preenche a lista de códigos com os
   valores reais. Esse ficheiro local está no `.gitignore` e **não** deve ser
   enviado para o GitHub.

Os códigos reais ficam guardados apenas no teu computador e no Supabase. O
repositório público nunca os contém.

Regra importante: no site, códigos com menos de 8 caracteres recebem
automaticamente o sufixo `-DULCENIA`. O SQL usa exatamente a mesma regra, por
isso a pessoa escreve o código curto e ele é normalizado antes de ser comparado.

Cada código abre a mensagem uma única vez. Para testar outra vez, cria um código
novo; evita reutilizar códigos reais.

---

## Visitas, painel privado e respostas

O site abre primeiro num ecrã simples que pede o nome; só depois aparece a
fotografia de abertura com o botão **Abrir a celebração**. A partir daí regista,
sem mostrar aviso de privacidade:

- **visitas** — nome, primeira visita, última visita e número de entradas;
- **tentativas do código** — certas e erradas, com o motivo;
- **carta e áudio** — quantas vezes a carta foi aberta, quantas vezes o áudio
  começou e se foi ouvido até ao fim;
- **respostas** — texto e/ou áudio gravado ou escolhido no próprio site.

O nome é normalizado: `Dulcénia` ou `Dona Dulcénia` ficam com o papel
`dulcenia`, para o painel destacar as visitas dela. Nomes diferentes no mesmo
dispositivo criam um visitante novo.

Podes pré-preencher o nome e marcar a origem do acesso no próprio link:

```
https://dulcenia-aniversario.onrender.com/?nome=Ana&origem=qr
https://dulcenia-aniversario.onrender.com/?nome=Michelle&origem=link
```

O campo `origem` (ou `utm_source`) aparece no detalhe do evento **Entrou no
site**, para distinguires QR de link. `?dulcenia=1` abre já com o nome
“Dulcénia”.

### Ativar no Supabase

1. Copia `supabase/analytics.example.sql` para `supabase/analytics.sql`.
2. Troca `SENHA_FORTE_AQUI` por uma palavra-passe forte e guarda-a bem.
3. **SQL Editor** → cola o conteúdo de `supabase/analytics.sql` e executa.

O script cria as tabelas `visitors`, `events`, `guest_replies` e
`admin_config`, as funções `register_visitor`, `log_event`, `submit_reply` e
`admin_dashboard`, e o bucket público `respostas` (só para leitura; o upload é
feito pela política RLS). As tabelas não têm leitura pública.

O ficheiro `supabase/analytics.sql` contém a palavra-passe real e está no
`.gitignore`. **Nunca** o envies para o GitHub.

### Abrir o painel

O painel fica em:

```
https://dulcenia-aniversario.onrender.com/admin.html
```

Pede a palavra-passe definida no SQL e guarda-a apenas na sessão do browser
(`sessionStorage`). Não há link para esta página no site e tem `noindex`.
Dentro do painel vês o resumo, as respostas (com leitor de áudio), a tabela de
visitantes (a Dulcénia destacada) e os eventos, com filtro por tipo e botão
**Atualizar**.

Se mudares a palavra-passe, volta a correr o bloco final do SQL ou altera
`admin_config` com `crypt('NOVA_PALAVRA', gen_salt('bf'))`.

---

## Música

A lista está em `content.js` → `music.playlist`:

- `Congratulations` — Ada Ehi
- `Goodness of God` — CeCe Winans
- `Favor de Deus` — Emylie Rodrigues
- `Infinitamente Mais` (começa a meio)
- `Raridade`

O site baralha a ordem a cada visita, faz fade ao mudar de faixa e começa
`Infinitamente Mais` a 50%. A regra `startAtRules` também faz `I Love Lord`
começar a meio **quando o ficheiro for carregado** no bucket `audio` e
adicionado à lista.

---

## Editar conteúdo

Tudo o que é texto está em `content.js`:

| Chave | O que muda |
| --- | --- |
| `intro` | bilhete de abertura, na voz das amigas |
| `timeline` | capítulos da história, incluindo “E agora, este dia” |
| `photoGroups` | secções da galeria e fotografias (com `probe` para ficheiros futuros) |
| `letters` | cartas públicas (só a carta-imagem da Larissa) |
| `verses` | mural de versículos |
| `quiz` | 106 perguntas, 4 opções e `perGame: 12` |
| `wishes` | 15 desejos, com `color` da folha e `ink` do texto |
| `videoList` | vídeos, miniaturas e `trimStart` |
| `music` | playlist e regras de início |
| `finale` | mensagem final, agradecimento e voz |

Nomes de ficheiros: `Mj` = Michelle, `Lr` = Lourena, `Fm` = família.
As fotografias opcionais entram na galeria através do campo `probe` de cada
secção; por omissão está vazio para não gerar pedidos ao Storage. Acrescenta aí
os ficheiros que já tenhas carregado.

---

## Publicar no Render

O site é 100% estático. O serviço já existe em
<https://dulcenia-aniversario.onrender.com>.

1. Faz commit e push para o GitHub.
2. No Render: **Manual Deploy → Deploy latest commit**.
3. Confirma a versão nova com `?v=23` e `?cb=...`.
4. Se o Render servir cache, espera alguns minutos ou faz novo deploy.

O deploy automático pode não disparar; o clique manual é o caminho seguro.

---

## Segurança e limitações

- A chave publishable é pública; as regras estão no RLS e na Edge Function.
- `private_letter` e `one_time_codes` não têm leitura pública.
- `visitors`, `events`, `guest_replies` e `admin_config` só são acessíveis pela
  função `admin_dashboard`, depois da palavra-passe.
- A resposta em áudio fica num bucket público (para o leitor funcionar), mas o
  caminho inclui identificadores aleatórios e não é listado no site.
- A função SQL consome o código de forma atómica e impede reutilização.
- A proteção contra cópia/impressão da mensagem é uma mitigação: nenhum site
  consegue impedir totalmente capturas de ecrã ou gravação.
- `fotos/02.jpg` está inválida e é escondida automaticamente.

## Checklist antes de partilhar

- [x] Conteúdo, galeria, quiz, árvore e temas no site
- [x] Edge Function `open-special-letter` publicada
- [x] Carta privada em imagem cifrada + chave na base de dados
- [x] Copiar o exemplo para `codigos-carta-reservada.sql`, preencher os códigos e executar
- [ ] Correr `supabase/analytics.sql` no Supabase e guardar a palavra-passe
- [ ] Testar um código e voltar a tentar usá-lo (a segunda tentativa deve falhar)
- [ ] Confirmar o deploy no Render com `?v=23`
- [ ] Abrir `admin.html`, ver os dados e enviar uma resposta de teste
- [ ] Testar no telemóvel (iPhone e Android)
