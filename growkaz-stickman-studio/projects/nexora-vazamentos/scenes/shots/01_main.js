// nexora-vazamentos — agenda de janeiro vazia? 3 vazamentos: não aparece, demora para responder, sem follow-up. Sem números de resultado.
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { pop, fadeIn, wt, PH, phone, chatHeader, bubble, handUnder, searchBar, result, stepBadge, bigText, card, iconDisc, calIcon, searchIcon, chatIcon, clockIcon, xIcon, checkIcon, toothIcon, endScene, recDesk, bgHome, bgRec } from '/nexora-kit/ui.js';

// cano paciente -> agenda com 3 furos. st[i]: 0 nada, 1 vazando, 2 consertado
function pipe(g, t, st, flow = 1) {
  const ui = S().ui, c = UI.bpStroke(), y = E.H * 0.4, x0 = 170, x1 = E.W - 170, xs = [0.3, 0.5, 0.7].map(f => x0 + (x1 - x0) * f);
  iconDisc(g, x0 - 20, y, 80, (g, X, Y, r, cc) => { circle(g, X, Y - r * 0.3, r * 0.28, cc); g.beginPath(); g.arc(X, Y + r * 0.45, r * 0.5, Math.PI, 0); g.fillStyle = cc; g.fill(); }, 1);
  iconDisc(g, x1 + 20, y, 80, calIcon, 1, flow > 0.9 ? ui.good : ui.gold, flow > 0.9);
  text(g, 'PACIENTE', x0 - 20, y + 125, { size: 34, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 });
  text(g, 'AGENDA', x1 + 20, y + 125, { size: 34, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 });
  rr(g, x0 + 70, y - 26, x1 - x0 - 140, 52, 26); g.fillStyle = '#0b2a4f'; g.fill(); g.strokeStyle = alpha(c, 0.8); g.lineWidth = 5; g.stroke();
  // fluxo: pontos andando; somem nos furos que vazam
  for (let i = 0; i < 14; i++) { const u = ((t * 0.35 + i / 14) % 1), x = x0 + 70 + u * (x1 - x0 - 140);
    const lost = st.some((s, k) => s === 1 && x > xs[k]); if (!lost || x < xs[0]) circle(g, x, y, 10, alpha(ui.gold, 0.9 * (lost ? 0.3 : 1))); }
  st.forEach((s, k) => { const x = xs[k]; if (s === 1) { for (let d = 0; d < 3; d++) { const q = (t * 1.6 + d / 3) % 1; circle(g, x + 4 * Math.sin(d * 5), y + 30 + q * 220, 11 * (1 - q * 0.5), alpha(ui.accent, 1 - q)); }
      text(g, String(k + 1), x, y - 70, { size: 54, color: ui.accent, font: FONTS.title, weight: 700 }); }
    if (s === 2) { rr(g, x - 34, y - 34, 68, 68, 12); g.fillStyle = ui.good; g.fill(); checkIcon(g, x, y, 22, '#071a33'); } });
}

// s01 — "Agenda de janeiro vazia?"
registerShot('s01', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.15 + 0.05 * k, x: 0, y: -40 };
  recDesk(g, t, cam, { typing: false, pose: POSES.think, expr: 'thinking' }); veil(g, '#040a16', 0.5);
  const ui = S().ui;
  card(g, E.W / 2, E.H * 0.3, 760, 520, pop(t, 0.1), (g, w, h) => {
    text(g, 'JANEIRO', 0, -200, { size: 58, color: ui.gold, font: FONTS.title, weight: 700, spacing: 3 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const busy = (r * 5 + c) % 7 === 3; rr(g, -330 + c * 134, -130 + r * 92, 120, 76, 12);
      g.fillStyle = busy ? alpha(ui.gold, 0.5) : alpha('#eaf4fb', 0.06); g.fill(); g.strokeStyle = alpha('#eaf4fb', 0.15); g.lineWidth = 2; g.stroke(); }
  });
  text(g, 'VAZIA?', E.W / 2, E.H * 0.62, { size: 110, color: ui.accent, font: FONTS.title, weight: 700, glow: 20, glowColor: alpha(ui.accent, 0.6), alpha: fadeIn(t, wt('vazia', info, 1.4) - 0.2) });
} });

// s02 — "Antes de investir mais, procure três vazamentos."
registerShot('s02', { draw(g, t, info) {
  UI.blueprint(g); const tT = wt('trs', info, 1.9);
  pipe(g, t, [0, 1, 2].map(i => t > tT - 0.2 + i * 0.25 ? 1 : 0), 0);
  bigText(g, [['ANTES DE INVESTIR MAIS', { at: 0.1, size: 62 }], ['3 VAZAMENTOS', { at: tT - 0.2, red: true, size: 100 }]], E.H * 0.62, t);
} });

// s03 — "Um: o paciente procura e não encontra sua clínica no Google."
registerShot('s03', { draw(g, t, info) {
  bgHome(g, t); const ui = S().ui, tN = wt('no', info, 1.6), cx = E.W / 2, cy = E.H * 0.53;
  phone(g, cx, cy, PH.w, PH.h * 0.92, (g, x, y, w, h) => { searchBar(g, x, y, w, 'dentista perto de mim', false);
    for (let i = 0; i < 4; i++) result(g, x, y + 260 + i * 195, w, { title: i === 0 ? 'Outra clínica' : 'Clínica odontológica' }, 1); });
  handUnder(g, cx, cy, PH.h * 0.92);
  card(g, cx, E.H * 0.6, 640, 150, pop(t, tN), (g) => { xIcon(g, -230, 0, 40, ui.accent); text(g, 'SUA CLÍNICA?', 40, 4, { size: 54, color: ui.cream, font: FONTS.ui, weight: 900 }); });
  stepBadge(g, '1 · NÃO APARECE', fadeIn(t, 0.05));
} });

// s04 — "Dois: ele encontra, manda mensagem e demora para receber resposta."
registerShot('s04', { draw(g, t, info) {
  bgHome(g, t, 40); const ui = S().ui, tM = wt('mensagem', info, 1.5), tD = wt('demora', info, 2.4), cx = E.W / 2, cy = E.H * 0.53;
  phone(g, cx, cy, PH.w, PH.h * 0.92, (g, x, y, w, h) => { chatHeader(g, x, y, w, 'Sua clínica', t > tD ? 'visto por último ontem' : 'online');
    bubble(g, x + 30, y + 170, w - 160, ['Oi! Queria agendar', 'uma avaliação.'], false, pop(t, tM - 0.2)); });
  handUnder(g, cx, cy, PH.h * 0.92);
  if (t > tD - 0.2) { iconDisc(g, cx, E.H * 0.6, 110, (g, X, Y, r, c) => clockIcon(g, X, Y, r, c, t * 8), pop(t, tD - 0.2), ui.accent); }
  stepBadge(g, '2 · DEMORA PARA RESPONDER', fadeIn(t, 0.05));
} });

// s05 — "Três: ele pede informação, não marca, e ninguém volta a falar com ele."
registerShot('s05', { draw(g, t, info) {
  bgRec(g, t); const ui = S().ui, tP = wt('pede', info, 0.9), tN = wt('ningum', info, 2.6), cx = E.W / 2, cy = E.H * 0.53;
  phone(g, cx, cy, PH.w, PH.h * 0.92, (g, x, y, w, h) => { chatHeader(g, x, y, w, 'Paciente');
    let yy = y + 160; yy += bubble(g, x + 30, yy, w - 160, ['Qual o horário de', 'vocês no sábado?'], false, pop(t, tP - 0.2)) + 20;
    yy += bubble(g, x + 130, yy, w - 160, ['Abrimos pela manhã.', 'Quer agendar?'], true, pop(t, tP + 0.4), null, 30) + 20;
    yy += bubble(g, x + 30, yy, w - 160, ['Vou ver e te aviso.'], false, pop(t, tP + 1.0)) + 30;
    if (t > tN - 0.2) { const a = fadeIn(t, tN - 0.2); g.save(); g.globalAlpha *= a; g.setLineDash([12, 12]); seg(g, [[x + 60, yy + 20], [x + w - 60, yy + 20]], 3, alpha('#eaf4fb', 0.4)); g.setLineDash([]);
      text(g, 'e ninguém volta a falar', x + w / 2, yy + 70, { size: 30, color: alpha(ui.accent, 0.9), font: FONTS.ui, weight: 800 }); g.restore(); } });
  stepBadge(g, '3 · SEM FOLLOW-UP', fadeIn(t, 0.05));
} });

// s06 — "Fechar esses vazamentos vem antes de comprar mais clique."
registerShot('s06', { draw(g, t, info) {
  UI.blueprint(g); const tF = wt('fechar', info, 0.2);
  const st = [0, 1, 2].map(i => t > tF + 0.3 + i * 0.35 ? 2 : 1), flow = st.every(s => s === 2) ? 1 : 0;
  pipe(g, t, st, flow);
  bigText(g, [['FECHE OS VAZAMENTOS', { at: 0.1, gold: true, size: 76 }], ['ANTES DE COMPRAR', { at: wt('antes', info, 1.6) - 0.2, size: 62 }], ['MAIS CLIQUE', { at: wt('clique', info, 2.8) - 0.3, size: 62 }]], E.H * 0.62, t);
} });

// s07 — CTA
registerShot('s07', { draw(g, t, info) { endScene(g, t, info, { pill: 'DIAGNÓSTICO GRATUITO', sub: 'LINK NA BIO', pillW: 820 }); } });
