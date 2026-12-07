// nexora-concorrente — o concorrente pode não ser melhor, só aparecer antes. Busca local: relevância, distância, reputação.
// Sem desmerecer colega, sem logo do Google (texto + ícones genéricos), sem número.
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { DENT } from '/nexora-kit/cast.js';
import { pop, fadeIn, wt, blink, PH, phone, chatHeader, bubble, handUnder, searchBar, result, stepBadge, bigText, card, iconDisc, searchIcon, pinIcon, pageIcon, checkIcon, star, endScene, bgHome } from '/nexora-kit/ui.js';

const DENT2 = { top: 'labcoat', face: 'none', head: 'none' };
const GY = () => E.H * 0.7;
function duo(g, t, o = {}) {
  const ui = S().ui;
  FX.pool(g, E.W / 2, GY() + 20, 900, 90, ui.gold, 0.1);
  drawFigure(g, { x: E.W / 2 - 230, y: GY(), s: 1.35, facing: 1, outfit: DENT, pose: breathe(o.pL || POSES.relaxed, t), expr: o.eL || 'neutral', look: [1, 0], rim: { color: '#7fdcff', dir: [0, -1], w: 4 }, blink: blink(t) });
  drawFigure(g, { x: E.W / 2 + 230, y: GY(), s: 1.35, facing: -1, outfit: DENT2, pose: breathe(o.pR || POSES.relaxed, t + 1), expr: o.eR || 'neutral', look: [-1, 0], rim: { color: '#7fdcff', dir: [0, -1], w: 4 }, blink: blink(t + 1.3) });
  text(g, 'VOCÊ', E.W / 2 - 230, GY() + 70, { size: 44, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 3, alpha: fadeIn(t, 0.2) });
  text(g, 'CONCORRENTE', E.W / 2 + 230, GY() + 70, { size: 44, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: fadeIn(t, 0.1) });
}

// s01 — "Seu concorrente pode não ser melhor que você."
registerShot('s01', { draw(g, t, info) {
  UI.blueprint(g); const tM = wt('melhor', info, 1.8);
  duo(g, t);
  bigText(g, [['SEU CONCORRENTE', { at: 0.1, size: 72 }], ['PODE NÃO SER', { at: tM - 0.6, size: 72 }], ['MELHOR QUE VOCÊ', { at: tM - 0.2, gold: true, size: 84 }]], E.H * 0.16, t);
} });

// s02 — "A diferença pode estar em outro lugar."
registerShot('s02', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tL = wt('lugar', info, 1.8);
  duo(g, t, { pL: POSES.think, eL: 'thinking' });
  iconDisc(g, E.W / 2, E.H * 0.4, 100, searchIcon, pop(t, 0.2), ui.gold, true);
  bigText(g, [['A DIFERENÇA PODE ESTAR', { at: 0.1, size: 60 }], ['EM OUTRO LUGAR', { at: tL - 0.4, gold: true, size: 90 }]], E.H * 0.16, t);
} });

// s03 — "Quando o paciente procura dentista perto de mim, ele aparece antes."
registerShot('s03', { draw(g, t, info) {
  bgHome(g, t); const ui = S().ui, a = wt('dentista', info, 1.4), b = wt('mim', info, 2.4) + 0.2, tA = wt('aparece', info, 3.2);
  const full = 'dentista perto de mim', n = Math.round(full.length * clamp((t - a) / (b - a))), cx = E.W / 2, cy = E.H * 0.5;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => { searchBar(g, x, y, w, full.slice(0, n), n < full.length);
    if (t > b) { const k = pop(t, b);
      result(g, x, y + 260, w, { title: 'Concorrente', stars: 5, lit: t > tA }, k);
      result(g, x, y + 455, w, { title: 'Clínica odontológica' }, k);
      result(g, x, y + 650, w, { title: 'Sua clínica', dim: true }, k); } });
  handUnder(g, cx, cy, PH.h);
  stepBadge(g, 'APARECE ANTES', fadeIn(t, tA - 0.2));
} });

// s04 — "E quem aparece antes recebe a primeira mensagem."
registerShot('s04', { draw(g, t, info) {
  bgHome(g, t, 40); const ui = S().ui, tP = wt('primeira', info, 1.8), cx = E.W / 2, cy = E.H * 0.5;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => { chatHeader(g, x, y, w, 'Concorrente', 'online');
    bubble(g, x + 30, y + 170, w - 160, ['Oi! Queria agendar', 'uma avaliação.'], false, pop(t, tP - 0.3)); });
  handUnder(g, cx, cy, PH.h);
  stepBadge(g, 'PRIMEIRA MENSAGEM', fadeIn(t, tP - 0.1));
} });

// s05 — "Na busca local, contam relevância, distância e reputação."
registerShot('s05', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui;
  const items = [[searchIcon, 'RELEVÂNCIA', 'relevncia'], [pinIcon, 'DISTÂNCIA', 'distncia'], [(g, x, y, r, c) => star(g, x, y, r * 0.8, c), 'REPUTAÇÃO', 'reputao']];
  bigText(g, [['BUSCA LOCAL', { at: 0.1, gold: true, size: 110 }]], E.H * 0.17, t);
  items.forEach(([ic, lab, w], i) => { const at = wt(w, info, 1.4 + i * 1.0), y = E.H * 0.33 + i * 200;
    iconDisc(g, E.W / 2 - 230, y, 80, ic, pop(t, at - 0.15), ui.gold, t > at);
    text(g, lab, E.W / 2 - 120, y + 4, { size: 66, color: ui.cream, font: FONTS.title, weight: 700, align: 'left', spacing: 2, alpha: fadeIn(t, at - 0.1) }); });
} });

// s06 — "Perfil completo, avaliações e uma página clara ajudam sua clínica a ser vista."
registerShot('s06', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tV = wt('vista', info, 4.6);
  const items = [['PERFIL COMPLETO', 'perfil', checkIcon], ['AVALIAÇÕES', 'avaliaes', (g, x, y, r, c) => star(g, x, y, r * 0.75, c)], ['PÁGINA CLARA', 'pgina', pageIcon]];
  items.forEach(([s, w, ic], i) => { const at = wt(w, info, 0.2 + i * 1.2), y = E.H * 0.2 + i * 180;
    card(g, E.W / 2, y, 860, 150, pop(t, at - 0.15), (g) => { ic(g, -350, 0, 42, ui.gold); text(g, s, -280, 4, { size: 54, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 1 }); }); });
  bigText(g, [['AJUDAM SUA CLÍNICA', { at: tV - 1.2, size: 62 }], ['A SER VISTA', { at: tV - 0.3, gold: true, size: 96 }]], E.H * 0.6, t);
} });

// s07 — CTA
registerShot('s07', { draw(g, t, info) { endScene(g, t, info, { pill: 'DIAGNÓSTICO GRATUITO', sub: 'LINK NA BIO', pillW: 820 }); } });
