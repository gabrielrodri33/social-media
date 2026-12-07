# lelayer3d: status e memória

## Onde estamos (2026-11-26)
- Perfil @le.layer3d. Logo recebido só em 150 px. Paleta extraída do logo (ver BRAND.md).
- Único post publicado até agora: catálogo de Natal (`posts/2025-referencia-conjunto-natal/`, também no Drive).
- Público, tom, idioma e forma de venda definidos (BRAND.md).

## Frequência (decidida em 2026-11-26)
1 post de feed por dia (alternando reel e criativo/foto/carrossel) + 1 story por dia.

## Fotos recebidas (2026-11-26)
- 38 fotos + 15 vídeos do Natal em `assets/2026-11-26-natal/` (catálogo em `CATALOGO.md`; vídeos só no Drive, fora do git).
- **Confirmado:** as figuras são impressões 3D reais com textura de tricô (a arte do 1º post representava peças reais).
  Gorro do Noel NÃO é removível (as fotos sem gorro são da montagem); bandejas rosa e marrom; embalagem em saquinho transparente sobre a bandeja.
- Peça nova vista: **biscoito de gengibre** (já estava no catálogo de preços).

## Pendências
- [ ] Gabriel aprovar pilares e plano da semana 1 (30/11 a 06/12) em `calendar.md`.
- [ ] Prazo-limite de encomenda para entregar antes do Natal.
- [ ] Vídeos: timelapse da impressão e macro das camadas (celular serve).
- [ ] Logo em alta (PNG transparente ou vetor).
- [ ] Prazo-limite de encomenda para o Natal? Prazo de produção? Envia pelos Correios ou só retirada?
- [ ] Número de WhatsApp para CTA.

## Decisões
- 2026-11-26: **preços confirmados pelo Gabriel = os do 1º post**: conjunto completo (arte do 1º post: rena, Papai Noel, boneco de neve, árvore + bandeja) R$ 69,99;
  bandeja R$ 25,00; cada figura R$ 14,99 (Papai Noel, boneco de neve, rena, árvore, urso, biscoito, pinguim).
- 2026-11-26: posts arquivados no Drive, `Social Media/lelayer3d/Posts/`; fotos brutas em `Fotos recebidas/`.
- 2026-11-26: tom varia por post (maker/divertido/premium), identidade visual fixa.

## 2026-11-29
- Reel `posts/2026-11-29-natal-montagem/` (template `Lelayer-Montage`, `studio/src/brands/lelayer3d/`): 11 cortes dos vídeos reais
  (mãos montando na bandeja, vitrine das peças com R$ 14,99, combinações, embalagem) + card final com preços confirmados e "Encomende pela DM".
  Sem áudio (música no app). Vídeos originais vieram 576×1024 do WhatsApp: pedir os arquivos originais do celular (mais nitidez).
- Ainda pendente: prazo de encomenda para o Natal (não mencionado no reel) e WhatsApp.
- Carrossel catálogo `posts/2026-11-30-conjunto-natal-carrossel/` (template `Lelayer-PhotoSlide`): capa + 6 figuras + bandeja + combinações + preços.
  Feito a partir da ideia da arte que a namorada do Gabriel gerou no ChatGPT (NÃO usada: peças da IA diferentes das reais).
  Ajustes do Gabriel (2026-11-30): capa com conjunto de 4 peças, rena e urso reenquadrados, slide do boneco removido (sem foto individual),
  slide de combinações com 1 foto (vista de cima da coleção). Ficou com 9 slides. Pedir fotos individuais de boneco de neve e biscoito.
- Gabriel tem uma arte institucional "Suas ideias em forma real" com o logo em alta: pedir esse arquivo de logo.

## 2026-12-03
- Pasta `posts/2026-12-03-arquitetura-reel/` (fora do plano da semana 1, a pedido do Gabriel):
  - **Reel** (18,9 s, `Lelayer-Montage`): projeto de arquitetura impresso em 3D (mídias de 01/12 no Drive): impressão camada por camada,
    peça saindo da impressora, cubos com suportes, resultado (25 cubos vermelhos). Card final "Também imprimimos para arquitetura e design",
    CTA "Orçamento pela DM". Sem preço, prazo nem material.
  - **Story** (10 s): "Produção de hoje" com os 4 vídeos de 03/12 (peças vermelhas planas na impressora) + "Encomendas pela DM".
  - Drive: `RASCUNHO-` reel, story, capa e LEGENDA.txt em `Posts/2026-12-03-arquitetura-reel` (`1QJk8R9f2i3c6eyG-4raQM-GWPdYaDF0-`).
  - Decisão de formato: reel para o projeto (processo + resultado conta história em movimento); story para a produção do dia (bastidor efêmero).
- `Montage.tsx` ganhou: foto como clipe (`.jpg/.png`, zoom lento), `rate` (velocidade, timelapse), `focus` (object-position),
  `fit: contain` (foto inteira sobre fundo desfocado) e `endDur: 0` (sem card final, usado no story).
- Mídias em `assets/2026-12-01-arquitetura/` e `assets/2026-12-03-producao/`; vídeos em `videos/` (fora do git, como manda o .gitignore).
- **Pendências novas:**
  - [ ] Confirmar com o cliente/escritório que pode mostrar o projeto de arquitetura (antes de publicar o reel).
  - [ ] O que são as peças vermelhas planas de 03/12? (o story não nomeia; se forem de cliente, mesma pergunta de autorização).
  - [ ] Vídeos de novo vieram do WhatsApp (464×832 e 576×1024): pedir os originais do celular.
- Ajustes do Gabriel (2026-12-03): reel sem a linha "Em lote, como este" no card final; story com "Produção de hoje" só nos primeiros 4 s
  (não repete a cada corte; sai letra por letra subindo com desfoque) e sem "Encomendas pela DM". Novo no `Montage`: `overlayTitle` + `overlayDur`.
  Drive: vídeos antigos foram para a lixeira e as versões novas subiram na mesma pasta.
- 2026-12-03 (tarde): fotos novas do resultado (5, peças montadas em composição sobre móvel branco, fundo cinza). No reel, saiu a foto antiga
  dos cubos soltos na mesa e entraram 4 novas (`assets/2026-12-01-arquitetura/resultado-*.jpg`): peça única, 3 empilhadas, composição de cima,
  composição de frente ("O resultado"). Reel agora 25 s. `resultado-peca-unica-cima.jpg` guardada, não usada (repete a peça única).
- Reel e story re-renderizados em 1440×2560 (28 MB e 18 MB): entregues ao Gabriel direto pelo app (passam do limite de ~3 MB do upload ao Drive).
  No Drive ficaram as cópias de 720p. Entrega de arquivo grande: aguardando decisão (Claude Code local + Drive para computador, ou receptor Apps Script).

## 2026-12-04
- Pasta `posts/2026-12-04-arquitetura-2-reel/`, só reel, a pedido do Gabriel. É o 2º projeto de arquitetura: cubos vermelhos com recorte curvo, 12 por mesa, montados numa grade 5×5 em que os recortes formam um padrão contínuo.
- Mídias em `assets/2026-12-04-arquitetura-2/`, com os vídeos em `videos/` (fora do git). Os vídeos vieram pelo WhatsApp em 576×1024, ampliados ~2,5× para 1440p, o que deixa a imagem mais mole.
- Fotos deixadas de fora: `impressora-outro-modelo.jpg` (outra impressora, peça diferente) e `impressora-meia-altura-37pct.jpg` (repete outra foto e mostra o painel com %).
- Render em 1440×2560, 21 s, sem áudio: a música entra no app. Entregue ao Gabriel pelo chat (32 MB).
- Drive: cópia de 720p, capa JPG e LEGENDA em `Posts/2026-12-04-arquitetura-2-reel` (`10zAN5gESTy3y2tE0FLRJ20aJ0q_BBu4j`).
- Não passou pelos revisores (pedido direto e rápido). A copy não cita material, prazo nem preço.
- Pendente: confirmar se o cliente autoriza mostrar o projeto (mesma dúvida do 03/12).
- 2026-12-04 (tarde): Gabriel subiu 2 PDFs em Fotos recebidas: apresentação acadêmica dos dois projetos de cubos (Arquitetura,
  disciplina Arte e Comunicação Visual). **Cubo Marajoara** = 1º projeto (posts de 01–03/12; inspirado nos grafismos da cerâmica marajoara,
  recortes ortogonais, 25 módulos 5×5×5 cm, filamento vermelho; as alunas pintaram o interior depois). **Módulos tridimensionais** = 2º (post de 04/12;
  curvas, diagonais, arcos, vazado e composição em Y). Regras: **nunca mostrar as páginas dos PDFs** (têm nomes e matrículas); imagens do PDF do
  Marajoara são renders, não usar como foto; usar "imprimimos", não "criamos". **As alunas sabem dos posts** (Gabriel, 2026-12-04).
  Decisão do Gabriel: repetir o mesmo projeto em vários posts não é problema; prioridade é preencher o feed.
  Ideias guardadas no calendar.md: carrossel "Dois cubos, duas ideias" (aguarda foto dos dois juntos) e reel narrado (voz da marca ainda não escolhida).
## 2026-12-01
- PUBLICADOS (informado pelo Gabriel): carrossel de Natal, reel de montagem e um criativo institucional "Suas ideias em forma real" (fixado; feito fora daqui).
- Produzidos: carrossel "amigo secreto" (01/12) e card "separado ou conjunto?" (02/12). PhotoSlide ganhou kinds `grid` e `bundle`.
  Pedir ao cunhado: prazo de encomenda do Natal, WhatsApp, fotos de outras peças (não natalinas), foto do boneco de neve e do biscoito.

## 2026-12-07
- Reel das renas (timelapse): **publicado pelo Gabriel** com o vídeo que ele mesmo editou. A pasta `posts/2026-12-07-renas-timelapse-reel/` ficou só com a ficha (vídeo de 472 MB nunca chegou aqui). Status `published`, sem link.
- Ainda pendente: vídeos originais do celular (não pelo WhatsApp) para os próximos reels.
