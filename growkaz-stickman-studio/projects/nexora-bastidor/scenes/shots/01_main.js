// nexora-bastidor — pessoas por trás da Nexora, fim de ano. Sem números (nem de clientes, nem de equipe), sem promessa. CTA: siga.
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { pop, fadeIn, wt, blink, PH, phone, searchBar, bigText, card, iconDisc, pill, toothIcon, searchIcon, pageIcon, chatIcon, xIcon } from '/nexora-kit/ui.js';

// equipe em boneco (genérica; não representa pessoas reais)
const TEAM = [{ top: 'tshirt', color: '#0e7490', head: 'none' }, { top: 'hoodie', color: '#1f3a5e', head: 'beanie', headColor: '#3fe0f5' }, { top: 'tshirt', color: '#5bb8e8', head: 'none' }];
const GY = () => E.H * 0.7;
function team(g, t, poses, o = {}) {
  const ui = S().ui, xs = [-300, 0, 300], s = o.s || 1.25;
  FX.pool(g, E.W / 2, GY() + 20, 900, 90, ui.gold, 0.12);
  TEAM.forEach((out, i) => { const p = o.at ? pop(t, o.at[i]) : 1; if (p <= 0) return;
    g.save(); g.globalAlpha *= Math.min(1, p);
    drawFigure(g, { x: E.W / 2 + xs[i], y: GY() + (1 - Math.min(1, p)) * 40, s, facing: i === 2 ? -1 : 1, outfit: out, pose: breathe(typeof poses === 'function' ? poses(i) : poses, t + i), expr: o.expr || 'smile', look: [i === 2 ? -0.5 : 0.5, -0.2], rim: { color: '#7fdcff', dir: [0, -1], w: 4 }, blink: blink(t + i * 0.7, 2.8) });
    g.restore(); });
}

// s01 — "Por trás da Nexora tem gente."
registerShot('s01', { draw(g, t, info) {
  UI.blueprint(g); const tG = wt('gente', info, 1.6);
  team(g, t, POSES.relaxed, { at: [tG - 0.3, tG - 0.15, tG] });
  bigText(g, [['POR TRÁS DA NEXORA', { at: 0.1, size: 72 }], ['TEM GENTE', { at: tG - 0.2, gold: true, size: 120 }]], E.H * 0.2, t);
  FX.dust(g, t, { count: 18, color: '#bfe6f8', a: 0.22 });
} });

// s02 — "Gente que estuda como o paciente procura um dentista."
registerShot('s02', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tP = wt('procura', info, 1.8);
  drawFigure(g, { x: E.W * 0.22, y: GY(), s: 1.35, facing: 1, outfit: TEAM[0], pose: breathe(POSES.think, t), expr: 'thinking', look: [1, -0.4], rim: { color: '#7fdcff', dir: [0, -1], w: 4 }, blink: blink(t) });
  const full = 'dentista perto de mim', n = Math.round(full.length * clamp((t - tP + 0.3) / 1.2));
  phone(g, E.W * 0.62, E.H * 0.42, PH.w * 0.62, PH.h * 0.62, (g, x, y, w, h) => {
    g.save(); g.translate(x, y); g.scale(0.62, 0.62); searchBar(g, 0, 0, PH.w, full.slice(0, n), Math.floor(t * 3) % 2 === 0);
    for (let i = 0; i < 4; i++) { rr(g, 60, 270 + i * 70, (PH.w - 120) * (0.8 - i * 0.12), 26, 13); g.fillStyle = alpha('#eaf4fb', 0.1); g.fill(); } g.restore();
  });
  bigText(g, [['ESTUDA COMO', { at: 0.2, size: 64 }], ['O PACIENTE PROCURA', { at: tP - 0.3, gold: true, size: 72 }]], E.H * 0.13, t);
} });

// s03 — "Que monta campanha, escreve página e olha o caminho até o WhatsApp da recepção."
registerShot('s03', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, xs = [-300, 0, 300];
  const tt = [wt('campanha', info, 0.6), wt('pgina', info, 1.7), wt('whatsapp', info, 3.6)];
  team(g, t, (i) => t > tt[i] ? POSES.point : POSES.relaxed, { at: [0, 0.05, 0.1] });
  [[searchIcon, 'CAMPANHA'], [pageIcon, 'PÁGINA'], [chatIcon, 'WHATSAPP']].forEach(([ic, lab], i) => { const p = pop(t, tt[i] - 0.15), x = E.W / 2 + xs[i], y = E.H * 0.27;
    iconDisc(g, x, y, 95, ic, p, ui.gold, t > tt[i]);
    text(g, lab, x, y + 150, { size: 42, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: Math.max(0, Math.min(1, p)) });
    if (i > 0 && p > 0) { g.setLineDash([10, 10]); seg(g, [[x - 300 + 105, y], [x - 105, y]], 4, alpha(ui.gold, 0.7)); g.setLineDash([]); } });
} });

// s04 — "E que aprendeu uma coisa este ano: marketing para clínica não é só anúncio."
registerShot('s04', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tM = wt('marketing', info, 2.2), tA = wt('anncio', info, 4.2);
  bigText(g, [['O QUE A GENTE', { at: 0.1, size: 64 }], ['APRENDEU', { at: 0.5, gold: true, size: 100 }]], E.H * 0.18, t);
  card(g, E.W / 2, E.H * 0.47, 620, 200, pop(t, tM - 0.2), (g) => {
    text(g, 'Patrocinado', -230, -50, { size: 30, color: ui.gold, font: FONTS.ui, weight: 900, align: 'left' });
    text(g, 'Anúncio', -230, 10, { size: 52, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left' });
    rr(g, -230, 50, 300, 16, 8); g.fillStyle = alpha('#eaf4fb', 0.25); g.fill();
    if (t > tA - 0.3) xIcon(g, 220, 0, 50, ui.accent);
  });
  bigText(g, [['NÃO É SÓ ANÚNCIO', { at: tA - 0.4, red: true, size: 80 }]], E.H * 0.62, t);
} });

// s05 — "É o caminho inteiro até a cadeira."
registerShot('s05', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tC = wt('cadeira', info, 1.6), y0 = E.H * 0.2, gap = 190, x = E.W / 2 - 180;
  const icons = [[searchIcon, 'ANÚNCIO'], [pageIcon, 'PÁGINA'], [chatIcon, 'WHATSAPP'], [(g, X, Y, r, c) => toothIcon(g, X, Y, r, c, 7), 'CADEIRA']];
  icons.forEach(([ic, lab], i) => { const at = 0.1 + i * (tC - 0.2) / 3, p = pop(t, at), y = y0 + i * gap, last = i === 3;
    if (i > 0) { const q = clamp((t - at + 0.25) / 0.25); seg(g, [[x, y - gap + 75], [x, y - gap + 75 + (gap - 150) * q]], 7, alpha(ui.gold, 0.8)); }
    iconDisc(g, x, y, 70, ic, p, last ? ui.good : ui.gold, last && t > tC);
    text(g, lab, x + 110, y + 4, { size: 54, color: last ? ui.good : ui.cream, font: FONTS.title, weight: 700, align: 'left', spacing: 2, alpha: Math.max(0, Math.min(1, p)) }); });
  bigText(g, [['O CAMINHO INTEIRO', { at: tC - 0.3, gold: true, size: 76 }]], E.H * 0.68, t);
} });

// s06 — "Obrigado por acompanhar a gente."
registerShot('s06', { draw(g, t, info) {
  UI.blueprint(g);
  team(g, t, (i) => posesAt(t + i * 0.15, [[0, POSES.relaxed], [0.3, POSES.wave]]));
  bigText(g, [['OBRIGADO', { at: 0.1, gold: true, size: 130 }], ['POR ACOMPANHAR', { at: 0.6, size: 66 }], ['A GENTE', { at: 0.8, size: 66 }]], E.H * 0.16, t);
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });

// s07 — "Siga a Nexora para o que vem no próximo ano."  topo livre para o logo oficial
registerShot('s07', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui;
  team(g, t, (i) => i === 1 ? POSES.cheer : POSES.wave, { s: 1.15 });
  pill(g, E.W / 2, E.H * 0.43, 'SIGA A @MKT.NEXORA', ease.outBack(prog(t, 0.2, 0.7)), '#0b6fa8', 860);
  text(g, 'O PRÓXIMO ANO VEM AÍ', E.W / 2, E.H * 0.43 + 125, { size: 46, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: fadeIn(t, 0.9) });
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });
