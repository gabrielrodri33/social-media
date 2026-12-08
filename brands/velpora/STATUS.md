# VELPORA: status e memória

_Atualize ao fim de cada sessão. Decisões sempre com data._

## Onde estamos (2026-11-26)
- Briefing recebido e salvo (`briefing-original.md`).
- Estúdio Remotion configurado com a paleta e as fontes oficiais.
- Primeiro template: `Velpora-QuoteCard` (feed 1080×1440). Primeiro rascunho: `posts/2026-12-01-brand-intro-quote/`.

## Frequência (decidida em 2026-11-26)
1 post de feed por dia (alternando reel e criativo/foto/carrossel) + 1 story por dia. Substitui a tabela do briefing §9.
(Revisada em 2026-11-26: antes era 2 feed + 1 reel + 2 stories por dia para Nexora e VELPORA.)

## Pendências
1. **Arquivo de produção do logo oficial.** O desenho está aprovado (imagem de referência), mas é raster
   1536×1024 com capas juntas, sem fundo transparente. Precisa de SVG ou PNG transparente.
2. **Cores do logo vs. paleta oficial** e **uso do ®** (ver BRAND.md): sem resposta ainda.
3. **Loja e produtos**: loja sendo finalizada, produtos entrando em breve. Até lá: nada de produto nem preço nas artes.
4. **Troca do @** para velpora.usa.
5. Fotos lifestyle: **Unsplash, só fotos sem rosto** (decidido em 2026-11-26). Falta a access key no ambiente social-media.
6. Voz ElevenLabs: adiada.

## Decisões
- 2026-11-26: copy pública 100% en-US; conversa interna em pt-BR.
- 2026-11-26: voz da VELPORA fica para depois.
- 2026-11-26: destaque REVIEWS fica vazio/oculto até existirem avaliações reais de clientes.
- 2026-11-26: posts arquivados no Google Drive, `Social Media/Velpora/Posts/` (ver DRIVE.md).
  Rascunho do primeiro post já está lá com prefixo RASCUNHO-.

## Próximos passos
- [ ] Gabriel aprovar o plano da semana 1 (30/11 a 06/12) em `calendar.md`.
- [ ] Gabriel: significado do nome VELPORA (reel de 02/12) e fonte das imagens lifestyle (reels de 30/11, 04/12, 06/12).
- [ ] Aprovar (ou ajustar) o QuoteCard e a copy do primeiro post.
- [ ] Montar templates da semana 1: reel de texto na tela, carrossel, story de enquete.
- [ ] Capas de destaque (precisam do logo/símbolo).

## 2026-12-03
- Carrossel `posts/2026-12-03-three-lines-carousel/` (5 slides) + story de enquete "Which line are you most excited about?" (CARE/COMFORT/EVERYDAY).
  Templates novos: `Velpora-LineSlide` (carrossel) e `Velpora-PollStory` (story com faixa livre para a figurinha).
- Ícones = recortes circulares das capas de destaque da referência oficial em `assets/destaques/` (ver ORIGEM.md); `studio/public/assets/velpora` → `brands/velpora/assets`.
- Revisor visual: texto mínimo 34 px. Eyebrows passaram de sage (contraste ~2,6:1) para forest a 70% em LineSlide, PollStory e QuoteCard.
- Lembrete: o plano da semana 1 ainda não foi aprovado formalmente pelo Gabriel; ele pediu o post do dia direto.
- Drive: pasta `2026-12-03-three-lines-carousel` (`1m1Lvp-zgjD0eheqpl5EqYSqPa1tC6SZi`), 5 slides + story em **1440p** (1440×1800 / 1440×2560) + LEGENDA, prefixo `RASCUNHO-`.
- [ ] Anotar aqui o resultado da enquete do story (ajuda a escolher a primeira linha de produto).
- 2026-12-01: post brand-intro-quote re-renderizado em 1080×1350 (padrão atual, margem de grid) e substituído no Drive (o antigo 1080×1440 foi para a lixeira).
- 2026-12-02: carrossel "Three lines. One promise." (adiantado de 03/12) + story enquete. Templates novos `Velpora-Slide` e `Velpora-Story`
  (studio/src/brands/velpora/Slide.tsx). 4 fotos Unsplash lifestyle em `assets/unsplash/` (CREDITS.json).
  O reel "What's in a name?" segue travado: falta o significado do nome VELPORA (Gabriel).

## 2026-12-04: Semana 2 planejada (05/12 a 11/12)
- **Decisão do Gabriel:** a partir de 05/12, por dia: 1 reel + 1 criativo/carrossel + 1 story. Semana fechada de sábado a sexta;
  produção em lote e entrega no Drive pelo `PADRAO-ENTREGA.md`.
- Plano em `calendar.md` (Semana 2: educação + lifestyle), status `idea`, **aguardando aprovação do Gabriel**. 14 feeds + 7 stories.
  Hora no LEGENDA.txt em America/Sao_Paulo: estático 14:00 (12 PM ET), reel 21:00 (7 PM ET).
- Reels sem voz e sem vídeo próprio: fotos Unsplash sem rosto + texto animado; música pelo app. Falta template de reel da VELPORA.
- [ ] Gabriel: significado do nome VELPORA até 09/12 (reel de 11/12; senão entra "This or that").
- [ ] Gabriel: ok para teaser "Something's coming" sem data (card de 11/12)?
- [ ] Fonte ASPCA para o checklist de decoração de fim de ano (08/12).

## 2026-12-04: marca pausada
- Gabriel: "vamos esquecer a velpora por hora". Plano da Semana 2 guardado no `calendar.md` como PAUSADA. Nada a produzir até ele retomar.

## 2026-12-07: post avulso de 08/12 (marca segue pausada)
- Gabriel pediu só o post de amanhã ("vamos gerar o post de amanhã"). Produzido o carrossel `2026-12-08-cold-weather-checklist` ("9 winter checks for dogs & cats", 5 slides) + story com caixa de perguntas. Status `draft`, Drive com `RASCUNHO-` (`18YKqmsmy6SqsmWZ6wH2IuqoP-j11w6K5`).
- Revisor-visual reprovou fonte < 34 px e texto pequeno em sage/caramelo (≈ 2,3:1): `Velpora-Slide` e `Velpora-Story` agora têm texto pequeno ≥ 34 px em forest a 80%. `Velpora-Slide` ganhou `items` (checklist numerado). Revisor-copy aprovou.
- **Unsplash recusando a chave (401 "access token is invalid") em 2026-12-07:** a busca não funciona. O Network secret de `api.unsplash.com` precisa ser revisto no ambiente social-media. Usada foto já baixada (cachorro sob toalha).
- AVMA e ASPCA bloqueadas pela rede do ambiente: dicas conservadoras de bom senso, com "ask your vet" na legenda.
- **Decidir:** hora da VELPORA. CLAUDE.md diz 14:00 SP (12 PM ET); PADRAO-ENTREGA (06/12) diz 12:00 para carrossel. LEGENDA.txt saiu com 14:00.
- Plano 07/12–15/01 continua parado no resto (produtos não definidos).

## 2026-12-07: produção de lançamento (produtos chegaram)
- Gabriel enviou fotos dos produtos e vídeos gerados no Muse: "bora começar a produção". Respostas dele: **luva = Rhino Ben, pente = oitabi** (revenda de marca de terceiro); o produto real é o do fornecedor e o Muse gerou vídeo em cima; **o fornecedor autoriza o uso das fotos**; loja abre **"essa ou a próxima semana"**, sem data exata.
- Fotos em `assets/produtos/` (origem em `assets/ORIGEM-produtos.md`). Vídeos Muse em `assets/videos/muse/` (fora do git). **Usável:** só o pente. **Não usar:** luva (some a marca, verso inventado), cadeirinha (detalhes inventados) e cama (revisor-copy viu textura pontilhada e objeto sob o cão que a foto não tem). `bed-clean.jpg` = foto do fornecedor com fundo clareado. `car-seat-clean.jpg` = foto do fornecedor com fundo clareado e a borda preta de baixo cortada; `comb-still-muse.jpg` = quadro do vídeo do pente.
- Template novo **`Velpora-ProductReel`** (`studio/src/brands/velpora/ProductReel.tsx`): cenas de texto ou de mídia (vídeo/foto num cartão 900 px), sem logo, rodapé só na última cena. `Velpora-Slide` ganhou `fit` (`contain` para foto de fundo branco) e `photoBg`.
- Produzidos (status `draft`): **09/12 reel teaser** `2026-12-09-something-new-reel` (21:00; cama, pente oitabi, cadeirinha, "Opening soon"; sem voz, música no app, **marcar AI info**) e **10/12 carrossel** `2026-12-10-first-picks` (14:00; 6 slides: cama, cadeirinha, pente oitabi, luva Rhino Ben). Story com enquete em cada dia. Substituem os itens do plano pausado para 09 e 10/12.
- Regras aplicadas: sem preço, desconto, prazo ou data; sem "orthopedic", "safe", "crash-tested"; descrição só do que se vê ou está na ficha do fornecedor; marcas de terceiro nomeadas sem sugerir fabricação própria nem parceria.
- **Decidir (Gabriel e sócio):** o briefing fala em marca própria; hoje o mix tem revenda de oitabi e Rhino Ben. Se a loja vai ser curadoria de marcas, isso muda o posicionamento ("Care Beyond Expectations" como curadoria) e a copy futura.
- **Revisão 07/12:** luva descrita pelo uso real da etiqueta ("pet hair glove", remover pelo de tecido), não "bath time"; "zip pocket" da cadeirinha saiu (sem ficha do fornecedor); legendas com no máximo 2 emojis.
- **Guardar por escrito (Gabriel):** a autorização do fornecedor e a confirmação de que oitabi e Rhino Ben são produtos originais. As imagens do pente e da luva parecem material da própria marca; nome e logo de terceiro só são seguros com produto original.
- **BRAND.md desatualizado:** diz "produtos ainda não definidos" e proíbe logo de terceiro legível. Falta registrar a exceção para a marca do produto revendido (decisão do Gabriel a confirmar).
- Drive (RASCUNHO-): 09/12 `1IADi1YaZ1awdgQ1lq-TlVK0qH7y0HqpO`, 10/12 `18xPgZSA90yyt8gMlQ__xWqNow9fpzRwP`. Revisores: 2 voltas, aprovados.
- **Pendente:** quando a loja abrir, confirmar link e nomes dos produtos na loja para o post de abertura; logo de produção continua pendente.
