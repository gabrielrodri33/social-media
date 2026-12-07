# Padrão de entrega dos posts — para o Claude Code e para o agendamento automático

Aprovado pelo Gabriel em 2026-12-04. Este é o contrato de entrega no Google Drive. O Mestre (agendamento automático) lê o Drive a cada 30 min e só agenda o que estiver exatamente neste padrão. Se algo fugir do padrão, não é agendado.

## 1. Pasta
- `Social Media/<Marca>/Posts/YYYY-MM-DD-slug/`
- Ex.: `2026-12-07-google-ads-caro`
- Slug minúsculo, com hífen, sem acento, sem espaço. A data é a data de postar.
- O nome da pasta é o mesmo da pasta do repo em `brands/<marca>/posts/`.

## 2. Rascunho x final — regra dura
- Enquanto for rascunho (aguardando aprovação do Gabriel), TODOS os arquivos da pasta levam o prefixo `RASCUNHO-`.
- Ao aprovar, o Claude Code sobe a versão final SEM o prefixo e joga o rascunho na lixeira (só se for o mesmo arquivo).
- Só a versão final sem `RASCUNHO-` pode ser agendada. Arquivo com `RASCUNHO-` nunca vai ao ar.
- Só o Gabriel aprova. O Claude Code nunca marca `approved` por conta própria.

## 3. LEGENDA.txt — cabeçalho fixo no topo
Todo post final tem um `LEGENDA.txt` (sem prefixo) com este cabeçalho, exatamente nesta ordem:
```
TIPO: reel
DATA: 2026-12-07
HORA: 18:00

LEGENDA DO FEED:
<legenda completa>

---
STORY DO DIA:
<texto do story>
```
- `TIPO` só pode ser: `reel`, `imagem` ou `carrossel`.
- `DATA` é `YYYY-MM-DD`, igual à data da pasta.
- `HORA` é sempre no fuso `America/Sao_Paulo` e segue a regra por tipo, definida pelo Gabriel em 2026-12-06: **criativo/imagem e carrossel às `12:00`; reel às `18:00`**. Se o `LEGENDA.txt` vier sem hora, o agendamento usa essa tabela por `TIPO`. A regra não muda o que já está programado.
- O `18:00` do reel é o melhor horário pelos insights dos últimos 28 dias (faixa 18h-21h é o pico todos os dias; sexta: 521 seguidores online em média, vs 477 em 15h-18h e 485 em 12h-15h).
- A legenda do feed é só o que estiver em `LEGENDA DO FEED`, até o `---`. Hashtags no final. Máximo 2.200 caracteres — se passar, avisar o Gabriel antes, nunca cortar.

## 4. Nome da mídia — a ordem é o nome do arquivo
- Reel: `01.mp4` + `capa.jpg` (obrigatória, 1080x1920). Vídeo 9:16, MP4.
- Imagem única: `01.jpg`
- Carrossel: `01.jpg`, `02.jpg`, `03.jpg`… na ordem que vai ao ar, no máximo 10. O `01` é a capa.
- Story: `01-story.png` ou `01-story.mp4` — nunca conta como feed.
- Não usar outros nomes para capa, story ou slides. Se o nome fugir disso, o agendamento não sabe o que é o quê.

## 5. O que vai para o repo
- Manter `post.md` (frontmatter `status`, `format`, `drive_folder:`) e `calendar.md` atualizados com o mesmo `TIPO`, data e hora.
- O repo guarda a fonte e a memória; o Drive guarda o arquivo final. Renders não vão para o git.
