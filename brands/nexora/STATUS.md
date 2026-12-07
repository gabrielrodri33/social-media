# Nexora: status e memória

## Onde estamos (2026-11-26)
- Perfil @mkt.nexora. Gestão do Instagram feita só neste repositório.
- `lp-nexora/criativos/` foi **removido** do repo da LP (2026-11-26). O teste técnico `NexoraOdonto`
  continua no histórico git do lp-nexora, se precisar consultar.
- Kit do logo copiado de `lp-nexora/nexora-brand` (somente leitura).
- Templates: `Nexora-Reel` (1080×1920, cenas com texto animado, sincroniza com a voz), `Nexora-Slide` (carrossel 1080×1350),
  `Nexora-StatementCard` (card 1080×1350), `Nexora-Story` (1080×1920 com área livre para figurinha).
- Semana 1 (30/11 a 06/12) **produzida** em `posts/`: 4 reels, 2 carrosséis, 1 card, 7 stories. Status: draft.
  Reels renderizados **sem narração** (chave do ElevenLabs ainda não configurada). Voz escolhida: `F6z5r8W1ZxTsvUyVlvpG`.

## Frequência (decidida em 2026-11-26)
1 post de feed por dia (alternando reel e criativo/foto/carrossel) + 1 story por dia.
(Revisada em 2026-11-26: antes era 2 feed + 1 reel + 2 stories por dia para Nexora e VELPORA.)

## Pendências
- [ ] **Vídeos de apresentação pessoal (Gabriel e João), 2026-12-03:** HTML + GSAP em `brands/nexora/apresentacao/`
      (`index.html?p=gabriel|joao`, dados em `pessoas.js`, render `node brands/nexora/apresentacao/render.mjs <pessoa>` → MP4 1080×1920 15 s
      com SFX gerados; música pela biblioteca do Instagram). **Renderizados com DADOS DE EXEMPLO** (cargo, números e experiência inventados
      como espaço reservado, faixa vermelha na tela, sem foto). Faltam do Gabriel: nome completo, cargo, foto, 3 números comprováveis e
      3 linhas de experiência, para cada um. Depois: `exemplo: false`, render, revisores, Drive.
      2026-12-03 (2ª rodada): entraram a experiência do Gabriel (full-stack, dados em hospitais de SP, pós em Segurança Cibernética) e
      3 números do João (+5 anos tráfego, +R$ 1 milhão investido, +7 anos vendas). **Fora por decisão pendente do Gabriel:**
      "+R$ 10 milhões gerados" e "R$ 1,1 milhão vendido num mês" (alegação de resultado, contraria "sem promessa milagrosa").
      Ainda faltam: números do Gabriel, 3 linhas de experiência do João, cargos, fotos. Nomes dos hospitais só com autorização.
      2026-12-03 (3ª rodada): números do Gabriel definidos por ele (+5 anos de desenvolvimento, +3 anos com dados na saúde, 2 hospitais de
      grande porte em SP). Proposta: "full-stack" vai no cargo ("Sócio e desenvolvedor *full-stack*") e a experiência traduz em benefício
      ("Landing page ou sistema completo do zero", "Relatório com dados de verdade", "Pós em Segurança Cibernética"), aprovado pelo Gabriel.
      Faixa navy atrás da foto (cena 2) removida a pedido do Gabriel. Gabriel perguntou por um vídeo único dos dois com narração ElevenLabs:
      conta ElevenLabs conferida em 2026-12-03 = plano free (sem licença comercial, sem clonagem, ~3,1 mil caracteres restantes).
- [ ] **Reel Black Friday (27/11)**: template novo `Nexora-Promo` (12 s). Antes de publicar, Gabriel confirma: R$ 2.500 é preço
      real anterior; "1 dia útil" é cumprível; data de fim da oferta; o que inclui o calendário. Trilha sem licença comercial.
- [ ] **Drive 30/11 (2026-11-26):** subiram capa, criativo, story e LEGENDA.txt (versão com fotos). **O MP4 (9,1 MB) não subiu:**
      a ferramenta do Drive aceita ~3 MB por envio. Rascunhos antigos foram para a lixeira. Gabriel decide como subir o reel.
- [ ] **Gabriel decide o uso do criativo estático de 30/11** (revisor-copy): substitui o reel no feed, vai para outro dia
      (com legenda própria) ou é peça de anúncio/story. Regra atual: 1 feed por dia.
- [ ] **30/11 refeito em 2026-11-26** (Gabriel achou o reel fraco): reel com 6 fotos Unsplash (sem rosto), véu navy, narração e
      trilha; + criativo estático 1080×1350 (`Nexora-PhotoCard`, arquivo `criativo.md`). Aguardando o Gabriel aprovar o
      visual ANTES de passar pelos revisores (decisão: revisão só depois do ok visual do Gabriel).
- [ ] **Licença ElevenLabs:** voz (Eric, premade, escolhida pelo Gabriel) e trilha (sound-generation) gerados no plano GRATUITO, que não tem
      licença comercial. Para publicar: plano pago (libera também a voz Samuel, a preferida). Amostras em assets/audio/amostras/ (Brian, Eric, Daniel).
- [x] 30/11 (cadeira-parada): bloqueio resolvido (link da bio → WhatsApp). Copy e visual **APROVADOS** em 2026-11-26;
      no Drive como RASCUNHO- (reel sem narração). Aguardando aprovação do Gabriel.
- [ ] Aplicar nos outros dias da semana o que foi corrigido em 30/11 (achado do revisor-copy): 02/12 legenda com
      "Chama no WhatsApp" → "Chame"; 04/12 e 06/12 botão "Link na bio" → WhatsApp explícito ("Chame no WhatsApp").
- [ ] Narração: conta ElevenLabs gratuita (402). Plano pago ou outra voz.
- [ ] **Drive fora do fluxo:** 01/12 subiu (30/11 já substituído pela versão aprovada) ao Drive (RASCUNHO-) ANTES da aprovação dos revisores. Manter como
      rascunho e substituir depois de aprovados. Daqui em diante: só sobe com APROVADO dos dois revisores.
- [ ] **Re-renderizar os feeds da semana 1 no padrão 1080×1350** (os carrosséis de 01/12 e 03/12 e o card de 05/12
      foram gerados em 1080×1440 antes do padrão; os templates já estão corrigidos). Reels e stories não mudam.
      No Drive, a substituir: 01/12 (carrossel em 1080×1440). 30/11 já está na versão aprovada. 02/12 a 06/12 não subiram:
      geração interrompida pelo Gabriel em 2026-11-26, aguardando ordem para continuar.
- [ ] Gabriel aprovar os 14 criativos da semana 1 (Drive, prefixo RASCUNHO-).
- [ ] Montar templates: reel com legenda na tela, carrossel educativo, card, story.
- [ ] Pilares de conteúdo da Nexora (não há briefing formal como o da VELPORA).
- [ ] Chave do ElevenLabs no ambiente cloud **social-media** (Network secrets, host api.elevenlabs.io, header xi-api-key).
      Depois: `node scripts/tts.mjs nexora <dia>` + render de novo nos 4 reels.

## Decisões
- 2026-11-27: **Higgsfield não está mais disponível** (Gabriel). Não há ferramenta para gerar pessoa/apresentador realista com
  lip sync. Vídeo com apresentador = gravação real (celular) editada no Remotion.
- 2026-11-26: modelos dos revisores validados contra a volta 1 do dia 30/11: revisor-copy em medium deixou passar a
  promessa "coloca sua clínica" → fica **opus/high**; revisor-visual em sonnet só pegou a pílula de 28 px depois do item
  "medir TODA linha de texto" no checklist → fica **sonnet/medium** com esse item.
- 2026-11-26: **o link da bio do @mkt.nexora leva ao WhatsApp** (Gabriel). Resolve a C1 do bloqueio de 30/11:
  CTA "Link na bio" + ícone de WhatsApp é coerente; o revisor-copy pediu deixar o WhatsApp explícito na copy.
- 2026-11-26: chave do ElevenLabs corrigida pelo Gabriel. Teste: **402 paid_plan_required**, a conta é gratuita e o plano
  gratuito não usa vozes da biblioteca pela API (a voz da Nexora `F6z5r8W1ZxTsvUyVlvpG` é de biblioteca). Gabriel decide:
  plano pago ou outra voz que a conta aceite. Reels seguem sem narração até lá.
- 2026-11-26: revisão enxuta (custo): revisor-visual roda quando um template muda + amostra semanal; copy de toda peça
  passa por check-post + revisor-copy; vários dias por rodada de revisor.
- 2026-11-26: criativos da Nexora produzidos aqui, no estúdio único.
- 2026-11-26: narração dos reels em pt-BR via ElevenLabs.
- 2026-11-27: teste do plugin GrowKaz (bonecos de palito): `growkaz-stickman-studio/projects/nexora-cadeira-vazia/`
  (27,8 s, 9:16 720p, voz Eric, trilha + SFX gerados, 1 cena 3D, logo PNG no fim). RASCUNHO no Drive (pasta `1UlbJ_ZWugsj8x79B8tP_3x-BZjE642p0`). Gabriel curtiu muito (2026-11-27).
  Pendências para publicar: licença da voz (plano pago ElevenLabs), render em 1080p, aprovação do Gabriel.
- 2026-11-27: comercial 12 s "preço riscado" (`posts/2026-11-27-black-friday-3d/`, template novo `Nexora-Strike3D`): Three.js
  (R$ 2.500 metálico cortado por laser → explosão → R$ 500), voz Eric 1,2×, SFX gerados pelo GrowKaz em `assets/audio/sfx/`.
  Narração escrita pela sessão. Status draft; aguardando o visual do Gabriel. Mesmas pendências: R$ 2.500 real, 1 dia útil, licença da voz.
- 2026-11-27: carrossel do sócio refeito (`posts/2026-11-27-seguidores-pacientes/`): mesma ideia ("seguidor não paga tratamento"),
  sem promessa de resultado (removidos "pacientes todos os dias", "ticket médio", "agenda com previsibilidade", gráfico subindo),
  slide 6 de CTA para o WhatsApp + story com enquete. `Nexora-Slide` ganhou `items` (✕/✓/cartões com ícone), `note` e `art: 'chat'`.
- 2026-11-27: criativo estático "O paciente chamou às 9h. A clínica respondeu às 15h." (`posts/2026-11-28-recepcao-whatsapp/`),
  tema novo (recepção / tempo de resposta). Template novo `Nexora-ChatCard` (texto + celular com conversa genérica, sem interface de terceiro).
- 2026-11-27: criativo estático "Perguntaram 'quanto custa?'. Não responda só com o preço." (`posts/2026-11-29-quanto-custa/`),
  par do 9h × 15h (sáb = problema, dom = solução). `Nexora-ChatCard`: selo `tone: good|bad`, celular mais alto, fonte menor com 5+ mensagens.
  PNG do 28/11 no Drive substituído pela versão nova do template (antigo foi para a lixeira).
- 2026-11-28: carrossel "seguidores × pacientes" publicado no perfil em 1:1 → o grid 3:4 cortou o texto (Gabriel: não refazer).
  Regra nova: `SAFE.feedGrid` (margem 135 px) em post único e capa de carrossel; ChatCard ajustado. Publicar carrossel sempre em 4:5.
  Story do dia 28 (enquete "quanto tempo a recepção leva para responder?") feito na pasta 2026-11-28-recepcao-whatsapp.
- Perfil: bio atual diz "Transformamos negócios em resultados 🚀" e "Marketing & Growth" (genérico, contradiz "sem promessa milagrosa"). Sugerir bio nova.
- 2026-11-28: posts do dia = feed 9h × 15h (re-render com margem de grid) + story enquete + reel animado `Nexora-ChatReel`
  (`posts/2026-11-28-recepcao-reel/`, 14 s, sem voz; música entra no app pela biblioteca liberada do Instagram = sem problema de licença).
  Drive atualizado em 2026-11-28: feed (margem nova), story e legenda na pasta do dia; reel na pasta 2026-11-28-recepcao-reel.
- 2026-11-28: Gabriel pediu para APAGAR os 3 posts do dia sobre recepção (feed 9h × 15h, reel, story): pastas removidas do repo
  e do Drive (lixeira). O dia 28 passa a ser sobre tráfego / landing page. "Quanto custa?" (29/11) continua. Templates ChatCard/ChatReel ficam.
- 2026-11-28: dia refeito sobre tráfego/landing: feed `Nexora-CompareCard` (página confusa × landing), reel `Nexora-FunnelReel`
  (busca → anúncio → página confusa/volta × landing → WhatsApp), story quiz. Telas genéricas em `studio/src/brands/nexora/Screens.tsx`.
- 2026-11-28 (data do Gabriel): reel "cadeira parada" PUBLICADO no dia anterior (informado pelo Gabriel; falta o link em published_url).
- 2026-11-28: reel animado narrado do dia 29 "quanto custa?" (`/video-animado`, projeto nexora-quanto-custa, 30 s 1080p).
  Defeito do plugin: expressão 'worried'/'sad' no bigFace sai com sobrancelha de bravo; usar 'thinking' para dúvida.
- 2026-11-30 (pedido no dia 29): posts de 30/11 = carrossel Google Maps adiantado de 01/12 (pasta renomeada para 2026-11-30-google-maps,
  re-renderizado no padrão atual) + story existente + reel narrado novo `posts/2026-11-30-google-maps-reel/` (Nexora-Reel, voz Eric).
  A semana anda um dia: 01/12 fica livre. Drive: pastas novas 2026-11-30-google-maps e -reel; a antiga 2026-12-01-google-maps foi para a lixeira.
  Trilha do Nexora-Reel baixada para 0,06 sob voz. Foto "pino-mapa.jpg" tem logo do Google Maps: não usar.
- 2026-12-03: posts do dia = **feed** carrossel "Impulsionar ≠ Google" (re-render 1080×1350 com listas ✓/✕, nota e cartões; CTA
  "Chame no WhatsApp") + story quiz; **reel** "Vocês garantem pacientes?" movido de 02/12 (pasta `2026-12-03-garantia-pacientes-reel`),
  refeito com 6 fotos Unsplash, **sem voz e sem trilha** (música pelo app). Story de caixa de perguntas do 02/12 removido.
  A sessão abriu no ambiente Default (sem ElevenLabs/Unsplash) e não pôde trocar para o social-media: narração pendente
  (voice.txt pronto). Não subiu ao Drive: aguarda ok visual do Gabriel → revisores → Drive. A pasta antiga do Drive
  `1qzOBJS3luTGgJUNe70PkrLe5tzOO0T_0` (2026-12-02-garantia-pacientes) tem render antigo: renomear/reaproveitar na subida.
  O 02/12 ficou sem post (passou).
- 2026-12-03: reel garantia **narrado** (Eric 1,15×, 25 s). A chave do ElevenLabs foi salva também no ambiente **Default**
  (Network secrets, header `xi-api-key`, sem prefixo; a 1ª tentativa caiu em `Authorization` e a API recusou). A conta segue
  **free** (checado em /v1/user/subscription): a voz continua sem licença comercial até o upgrade.
- 2026-12-03: Gabriel disse que o post do dia "já está postado" (não especificou se reel garantia, carrossel ou ambos: confirmar e
  preencher published_url). Pediu um post totalmente novo; das 5 ideias escolheu a 3: **reel animado "Clínica que vive só de indicação"**
  (pilar Dor, tema inédito). `/video-animado`, projeto `growkaz-stickman-studio/projects/nexora-so-indicacao/`, 37,7 s, 14 cenas,
  voz Eric 1,15×, logo aos 33,9 s, −14,4 LUFS. Ficha em `posts/2026-12-03-so-indicacao-reel/`. No Drive (2026-12-03): pasta `2026-12-03-so-indicacao-reel`
  (`10s6y9_z8A25rEG34CRJb4rCZJP7vNItV`) com `RASCUNHO-` MP4 720p 2,3 MB + capa + LEGENDA.txt; final 1080p (13 MB) só local, o Gabriel sobe se quiser. Ideias não usadas (guardar): reel "avaliação 1 estrela" (recomendada), carrossel
  "o que o CFO não deixa postar" (conferir a resolução antes), feed "Google Ads é caro?".
  Container novo precisou de `pip install numpy scipy` e `npm install` no growkaz-stickman-studio.
- 2026-12-03: carrossel "Impulsionar ≠ Google" subido ao Drive (pasta `1FslGO5GYZPeycU0gRUA6HNa32fKIv4gx`): 6 slides + story + LEGENDA.txt, prefixo `RASCUNHO-`.
- 2026-12-03: a pasta antiga do carrossel no Drive estava na **lixeira** (upload caiu lá sem aparecer). Pasta nova `1FslGO5GYZPeycU0gRUA6HNa32fKIv4gx`.
  Lição: antes de subir numa pasta listada no DRIVE.md, conferir `trashed: false` (get_file_metadata).
- 2026-12-04: Gabriel informou que o reel "Como a Nexora trabalha, em 4 passos" (`posts/2026-12-04-como-funciona`) **já foi publicado**,
  sem informar data e link. Marcado `published`. As mudanças feitas hoje nele (fotos, CTA, voz nova) foram revertidas para a pasta ficar fiel ao publicado.
  O post de hoje precisa de um tema novo.
- 2026-12-04: Gabriel informou que "contas no nome" (05/12) e "agenda de janeiro" (06/12) **também já foram publicados** (marcados `published`; data e link a registrar).
  Lição: perguntar o que já saiu antes de produzir item do calendário. Temas escolhidos para os próximos posts: (A) reel animado "Avaliação 1 estrela: e agora?" e (C) criativo "Google Ads é caro?".
- 2026-12-04: **reel animado "Avaliação 1 estrela: e agora?"** (`posts/2026-12-04-avaliacao-1-estrela-reel/`, projeto GrowKaz
  `nexora-avaliacao`, 37,9 s, 1440×2560, voz Eric 1,15×, −14,5 LUFS, logo aos 34,7 s) + story enquete. **Criativo "Google Ads é caro?"**
  (`posts/2026-12-05-google-ads-caro/`, template novo `Nexora-SwapCard`: pares ✕→✓) + story quiz. revisor-visual APROVADO nos dois;
  revisor-copy interrompido pelo Gabriel, que aprovou ("ficou top") e mandou subir. Drive: `1VvITuaU-Av8so4H56FYqnhSG5raEEJG2` (reel 720p,
  capa, story, LEGENDA) e `12mz-_85805AhfOZFJDsLiZdBpk_NmB9n`. 1440p do reel entregue no chat. Status segue `draft`.
  Pendências: voz sem licença comercial (ElevenLabs free); marcar "AI info"; confirmar que gestão do Google Meu Negócio está no serviço.
  Unsplash não autentica no ambiente desta sessão (401): fotos novas dependem do ambiente social-media.
- 2026-12-01: posts do dia = carrossel "impulsionar × Google" (adiantado de 03/12) + story quiz + reel "garantia de pacientes"
  (adiantado de 02/12, agora com voz Eric, fotos novas e trilha). Pastas renomeadas para 2026-12-01-*. 02 e 03/12 ficaram livres.
  Drive: pastas novas 2026-12-01-*; as antigas 2026-12-02/03 foram para a lixeira.
- 2026-12-02: posts do dia = reel "como a Nexora trabalha" (adiantado de 04/12, voz + fotos) + card "contas no nome da clínica" (adiantado de 05/12) + story do card.
  Sobra da semana planejada: só "agenda de janeiro" (06/12). Precisa de plano novo a partir de 03/12.
  Fotos Unsplash rejeitadas hoje (não usar): laptop com gráfico "20% growth" (sugere resultado), jornal com rosto, monitor de bolsa, interface de SaaS com rostos.
- 2026-12-04: **branches unificadas na main.** A branch `fix/loving-ramanujan` (01–02/12) tinha adiantado "garantia", "impulsionar",
  "como funciona" e "contas no nome" para 01–02/12 (são as versões publicadas: `posts/2026-12-01-*` e `posts/2026-12-02-*`). As pastas de 04/12 e
  05/12 desses temas deixaram de existir (eram cópias antigas); "como funciona" e "contas no nome" de 02/12 marcados `published`.
  Os refeitos de 03/12 (`2026-12-03-impulsionar-vs-google`, `2026-12-03-garantia-pacientes-reel`) continuam como pastas próprias.

## 2026-12-04: Semana 2 planejada (05/12 a 11/12)
- **Decisão do Gabriel:** a partir de 05/12, por dia: 1 reel + 1 criativo/carrossel + 1 story. Semana fechada de sábado a sexta;
  produção em lote e entrega no Drive pelo `PADRAO-ENTREGA.md`. Substitui a frequência de 2026-11-26.
- Plano em `calendar.md` (Semana 2), status `idea`, **aguardando aprovação do Gabriel**. 14 feeds + 7 stories. Estático 12:00, reel 18:00.
- Sábado 05/12 reaproveita `google-ads-caro` (criativo + story, já em draft no Drive). 06/12 ganhou reel novo (bio do Instagram)
  porque `agenda-janeiro` está marcado `published`.
- 2026-12-04 (ajuste do Gabriel): **nada sobre fidelidade ou multa** em nenhum post. Mais landing page no roteiro: 4 posts (06, 08, 09, 10/12)
  substituíram bio do Instagram, reel de avaliação, "5 posts sem antes e depois" e "busca específica" (guardados como pauta futura).
- [ ] Gabriel: a Nexora entrega uma landing page por tratamento? (card de 10/12)
- [ ] Gabriel ou fonte oficial: texto vigente da norma do CFO sobre publicidade (card de 07/12).
- [ ] Escopo real do diagnóstico gratuito (card de 11/12).
- [ ] Licença ElevenLabs (plano gratuito sem uso comercial): até resolver, reels da semana sem narração (texto na tela + música do app).
- 2026-12-04 (versão 3 do plano, a pedido do Gabriel): mantém as pautas da versão 1 e **acrescenta landing page**. Sábado 05/12: reel
  "jornada do paciente" (busca → anúncio → landing page → WhatsApp → agendamento), ideia do Gabriel, contada do ponto de vista do paciente
  para não repetir o reel de 28/11. O que não coube em 14 posts está em "Pauta guardada" no calendar.md. **Só planejamento: nada produzido.**
- 2026-12-04: reel de 05/12 passa a ser **narrado**, explicando a função de cada etapa da jornada (Gabriel). Roteiro proposto no calendar.md; formato A (bonecos) ou B (telas) a decidir.
- 2026-12-04: formato do reel de 05/12 = **bonecos animados GrowKaz** (Gabriel).
- 2026-12-04: **Gabriel reprovou a v3** (temas já feitos; "landing page por tratamento" sem sentido; não quer HTML, plano vai no chat). Semana 2 refeita (v4):
  só o reel da jornada ficou; resto é tema novo no perfil. Antes de planejar, conferir a lista de temas já publicados no calendar.md.
- 2026-12-04: "Google Ads é caro?" publicado hoje (Gabriel). Sábado 05/12 ganhou criativo novo: "Linktree com 8 botões?" + story enquete.
- 2026-12-04: **plano v4 aprovado pelo Gabriel; produção da semana 2 feita em lote** (14 pastas: 7 estáticos com story + 7 reels; status `draft`).
  - Seg 07/12 18:00: reel de remarketing trocado por **"dentistês"** (remarketing de saúde esbarra nas políticas de anúncio personalizado do Google/Meta). Remarketing fica como pauta.
  - Revisor-copy reprovou 3 e a sessão principal corrigiu:
    - jornada: "ele **pode** mostrar…" e tela "PODE APARECER NO TOPO"; voz regerada.
    - página-confiança: sem nomes de pacientes copiados.
    - diagnóstico: só o escopo já publicado.
  - Ajustes aplicados:
    - CTA do paciente-sumiu: "Sua clínica fala com quem já é paciente?".
    - Conta do números-2027: "contatos que vieram do anúncio".
    - Tirados "na primeira semana" e "todo mês".
    - Pergunta do story foto-real reescrita.
  - **Pendências para o Gabriel:**
    - Licença da voz da jornada: ElevenLabs free não tem licença comercial. Opções: plano pago ou decisão dele.
    - Escopo real do diagnóstico, para ampliar o card.
    - Nexora organiza retornos de paciente? Se sim, o CTA antigo volta.
    - Norma do CFO sobre avaliações identificadas e sobre CRO na página.
  - Reels sem narração saem sem música: adicionar no app. A jornada leva o rótulo "AI info".
  - Novo script `scripts/pacote-drive.py <pasta> [--final]`: monta `render/drive/` no padrão do Drive. A cópia do reel sai em 720p quando passa de 3 MB.
  - Revisor-visual: textos de 26 e 28 px nos templates StatementCard e Slide subiram para 34 px. Vale para todos os posts futuros com esses templates.
  - Nexora-Reel ganhou o campo opcional `size` por cena: força o tamanho do título quando uma palavra longa invade a faixa dos botões.
  - **Lote inteiro no Drive com o prefixo RASCUNHO-, status draft, aguardando aprovação do Gabriel.** As 14 pastas estão em DRIVE.md e no calendar.md.

## 2026-12-05: Semana 2 aprovada e entregue final
- Gabriel aprovou o lote inteiro ("gostei de todos") e pediu voz em todos os reels sem voz.
- Cota ElevenLabs grátis: ~942 caracteres restantes (zera em 2026-12-24); os 6 reels pediam ~2.100. Gabriel escolheu usar o saldo grátis agora:
  **voz só em Dom 06 (paciente-sumiu) e Seg 07 (dentistês)**, re-renderizados no tempo da fala, -14 LUFS.
- Ter 08 a Sex 11: reels seguem sem voz; `voice.txt` pronto em cada pasta. Para narrar: plano pago (Starter, licença comercial) ou esperar 24/12, rodar `node scripts/tts.mjs nexora brands/nexora/posts/<dia>`, renderizar, `scripts/pacote-drive.py <post> --final` e trocar 01.mp4/capa.jpg no Drive.
- Nenhuma voz do lote tem licença comercial (plano grátis), jornada incluída. Risco aceito pelo Gabriel. Marcar "AI info" nos reels com voz.
- 14 pastas no Drive com versão **final** (sem RASCUNHO-), rascunhos na lixeira. Status `approved` nos post.md e no calendar.md. O Mestre agenda sozinho.

## 2026-12-07: Lote 12/12–15/01 produzido (só estáticos + stories)
- Pedido do Gabriel: produzir o calendário 12/12–15/01 (montado com o Muse) **sem reels**. 35 posts de feed às 12:00 (23 carrosséis, 9 StatementCard, 3 SwapCard) + 35 stories.
- Gerador das fichas: script de rascunho fora do repo; **as fichas `post.md` agora são a fonte da verdade** (não regenerar por cima: perde `drive_folder` e `## Revisões`).
- Revisor-copy: 8 reprovações corrigidas (17/12, 20/12, 24/12, 27/12, 02/01, 03/01, 04/01, 11/01). Revisor-visual: 35 aprovados, 0 correções.
- Drive: 35 pastas com prefixo `RASCUNHO-` (208 arquivos), status `draft`. IDs em DRIVE.md e tabela no calendar.md.
- Emoji não renderiza na fonte do story (vira quadrado): nunca colocar emoji em props.
- **Pendências para o Gabriel decidir antes de aprovar:**
  1. Escopo do diagnóstico: 14/12, 29/12 e 11/01 citam Google/Instagram/página/WhatsApp; o card de 11/12 dizia Google, Instagram, concorrência.
  2. 15/01 "primeiros 30 dias": o processo descrito é real?
  3. 19/12 (reativação de base) e 18/12/10/01 (mensagens para recepção): a Nexora entrega isso?
  4. 18/12: dá para ter a estrutura pronta antes de 2027?
  5. 20/12 "uma página por tratamento" vs. nota antiga no calendar.md.
  6. 24/12 (pessoas da Nexora): sem foto da equipe; story pede foto real.
  7. Normas do CFO sobre avaliações e CRO na página (27/12, 28/12).
  8. Temas repetidos: 30/12 ≈ "quanto custa" (29/11), 12/01 ≈ link da bio (05/12), 06/01 ≈ 15/12.
  9. Reels 18:00 do plano não produzidos (por pedido). Reels 08–11/12 seguem sem voz.
- **2026-12-07: aprovado em lote pelo Gabriel ("Todos aprovados"), sem resposta às pendências 1–8 acima: risco aceito por ele.** Status `approved` nos 35 `post.md`.
- Entrega final: os arquivos finais (`pacote-drive.py --final`) são byte a byte iguais aos rascunhos (hash conferido), então os 208 arquivos do Drive foram **renomeados** (sem `RASCUNHO-`) em vez de reenviados. Busca no Drive por "RASCUNHO" no lote: zero. Pastas prontas para o agendamento.
- Ainda vale revisar antes de cada data: pendências 1–7 continuam sem confirmação (se algum serviço citado não existir, apagar/trocar o post antes de publicar).

## 2026-12-07: ElevenLabs Starter assinado (Gabriel)
- Plano `starter` confirmado na API (30.265 caracteres/mês). Vozes geradas a partir de agora têm licença comercial.
- Reels 08, 09, 10 e 11/12 narrados (Eric), re-renderizados no tempo da fala, −14 LUFS; 01.mp4 e capa trocados no Drive (antigos na lixeira).
- Reel 07/12 (dentistês, sai hoje 18:00): voz regerada no Starter (mesmo texto e voz) e 01.mp4 trocado no Drive, para sair com licença.
- Continuam com voz do plano grátis (sem licença): jornada 05/12 e paciente-sumiu 06/12 (já no ar), além dos reels narrados de 01–03/12. Upgrade não licencia retroativamente.
- Marcar "AI info" em todos os reels com voz.

## 2026-12-07: Reels 12/12–15/01 produzidos e aprovados (voz Samuel)
- Pedido do Gabriel: 35 reels das 18:00 com a voz do Samuel (escolhida no lugar do Eric). São 27 em `Nexora-Reel` com fotos Unsplash sem rosto e 8 animados com bonecos GrowKaz: 12/12, 17/12, 19/12, 24/12, 25/12, 26/12, 03/01 e 13/01. Cenas compartilhadas em `growkaz-stickman-studio/nexora-kit/`. Tudo em 1440×2560 e −14 LUFS.
- Revisores (copy + visual) com até 2 voltas. Correções de texto/voz em 13/12, 22/12, 26/12 (referente do "ele"), 27/12, 28/12, 02/01 e 08/01 (fotos), 06/01, 09/01 (virou bastidor do diagnóstico), 11/01, 14/01 e 15/01. Capas de 06/01 e 11/01 caíam no fade: `frame: 30`.
- **Aprovados em lote pelo Gabriel em 2026-12-07** ("todos aprovados já"). Status `approved`, `drive_folder` e `## Revisões` gravados nos 35 `post.md`. Tabela no calendar.md e IDs no DRIVE.md.
- **Drive (finais, sem RASCUNHO-): 29 de 35 completos.** Faltam os MP4 de 6 animados, porque passam do limite de envio: 12/12 (8,0 MB, já tem capa e legenda), 17/12 (8,2), 19/12 (9,3), 24/12 (8,9), 26/12 (9,0) e 13/01 (8,8). As pastas de 17/12, 19/12, 24/12, 26/12 e 13/01 estão vazias. Os arquivos estão em `brands/nexora/posts/<dia>/render/drive/` (fora do git). **Decisão do Gabriel:** recomprimir para ≤ 7,3 MB ou subir manualmente.
- **Limite real do upload pelo conector do Drive: ~7,5 MB de arquivo por chamada** (os 10 MB do pedido incluem o base64). Mirar ≤ 7,3 MB. `scripts/pacote-drive.py` ainda avisa só acima de 9,5 MB.
- Reels de 07 a 11/12: 01.mp4 trocado no Drive pela versão 1440p (o antigo, em 720p, foi para a lixeira). Capa e legenda não mudaram.
- **Pendências aceitas pelo Gabriel ao aprovar (revisar antes de cada data):**
  - CTAs que pressupõem serviços não confirmados: follow-up, base antiga, recepção (pendências 1 e 3 do lote de estáticos).
  - Reel e estático parecidos no mesmo dia: 24/12, 25/12 e 03/01. O 09/01 também ficou parecido com o 11/01.
  - A pasta de 09/01 continua com o nome `previa-personalizada`, mas o conteúdo virou bastidor do diagnóstico.
  - Fotos de 13/12 e 12/01 mostram interface de mapa de NY (sugestão do revisor, não bloqueante).
  - Marcar "AI info" em todos.
