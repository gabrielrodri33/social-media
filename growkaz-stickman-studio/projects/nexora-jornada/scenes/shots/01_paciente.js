// shots/01_paciente.js — jornada do paciente: casa à noite, busca, anúncio, landing page (celulares genéricos, sem logo de terceiro).
import { E, V, S, registerShot, layer, blurLayer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { home, sofa } from '../sets/home.js';
import { PAT } from '../cast.js';
import { phone, handUnder, pop } from './_ui.js';

const PH = { w: 660, h: 1160 };
const wt = (w, info, d) => (wordTime(w, info.shot.start) ?? info.shot.start + d) - info.shot.start;
export function stepBadge(g, str, a) { if (a <= 0) return; const ui = S().ui;
  g.save(); g.globalAlpha *= a; rr(g, E.W / 2 - 300, V(130, 250), 600, 100, 50); g.fillStyle = alpha('#071a33', 0.85); g.fill(); g.strokeStyle = ui.gold; g.lineWidth = 4; g.stroke();
  text(g, str, E.W / 2, V(180, 300), { size: 46, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 3 }); g.restore(); }
const bgHome = (g, t, x = 0) => { blurLayer(g, 14, (g) => home(g, t, { z: 1.6, y: -200, x })); veil(g, '#040a16', 0.38); };
function searchBar(g, x, y, w, str, caret) {
  rr(g, x + 40, y + 110, w - 80, 100, 50); g.fillStyle = '#eaf4fb'; g.fill();
  g.strokeStyle = '#0d1a2e'; g.lineWidth = 6; g.beginPath(); g.arc(x + 105, y + 158, 20, 0, 7); g.stroke(); seg(g, [[x + 120, y + 173], [x + 138, y + 191]], 7, '#0d1a2e');
  text(g, str + (caret ? '|' : ''), x + 150, y + 162, { size: 36, color: '#0d1a2e', font: FONTS.ui, weight: 800, align: 'left' });
}
function result(g, x, y, w, ad, lit, k = 1) {
  if (k <= 0) return; const ui = S().ui; g.save(); g.globalAlpha *= Math.min(1, k);
  rr(g, x + 40, y, w - 80, 170, 26); g.fillStyle = lit ? alpha(ui.gold, 0.25) : alpha('#eaf4fb', 0.08); g.fill();
  if (lit) { g.strokeStyle = ui.gold; g.lineWidth = 4; g.stroke(); }
  if (ad) text(g, 'Patrocinado', x + 80, y + 40, { size: 24, color: ui.gold, font: FONTS.ui, weight: 900, align: 'left', spacing: 1 });
  text(g, ad ? 'Sua clínica' : 'Clínica odontológica', x + 80, y + (ad ? 88 : 70), { size: 36, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
  rr(g, x + 80, y + (ad ? 122 : 108), w * 0.5, 14, 7); g.fillStyle = alpha('#eaf4fb', 0.25); g.fill(); g.restore();
}

// s01 — "Terça à noite, o dente incomodando."
registerShot('s01', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.18 + 0.07 * k, x: -20 * k, y: -40 };
  const { GY, M } = home(g, t, cam);
  const s = V(1.5, 1.6), x = E.W / 2 - V(60, 40);
  layer(g, cam, 1, (g) => {
    sofa(g, x + 20, GY, s, M);
    const pose = { ...POSES.sit, eF: [24, -150], hF: [16, -196] };   // mão no rosto
    drawFigure(g, { x, y: GY - 18 * s, s, facing: 1, outfit: PAT, pose: breathe(pose, t), expr: 'sad', look: [0.3, 0.2], rim: { color: M.rim, dir: [1, -0.4] }, shadow: false, blink: (t % 2.4) > 2.3 });
    const tD = wt('dente', info, 1.2); if (t > tD) { const p = 0.5 + 0.5 * Math.sin((t - tD) * 10), hx = x + 70 * s, hy = GY - 18 * s - 215 * s;
      for (let i = 0; i < 3; i++) seg(g, [[hx + 20 + i * 18, hy - 30 - i * 26], [hx + 50 + i * 18, hy - 44 - i * 26], [hx + 36 + i * 18, hy - 60 - i * 26]], 6, alpha(S().ui.accent, 0.5 + 0.5 * p)); }
  });
  const a = ease.out(prog(t, 0.1, 0.45));
  stepBadge(g, 'TERÇA · 21h', a);
  FX.dust(g, t, { count: 25, color: '#ffe8c8', a: 0.22 });
} });

// s02 — "Ela pega o celular e busca: dentista perto de mim."
registerShot('s02', { draw(g, t, info) {
  bgHome(g, t);
  const a = wt('dentista', info, 1.7), b = wt('mim', info, 2.6) + 0.2, full = 'dentista perto de mim', n = Math.round(full.length * clamp((t - a) / (b - a)));
  const cx = E.W / 2, cy = E.H * 0.47 - 20 * ease.inOut(t / info.dur);
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    searchBar(g, x, y, w, full.slice(0, n), Math.floor(t * 3) % 2 === 0 || n < full.length);
    for (let i = 0; i < 4; i++) { rr(g, x + 60, y + 270 + i * 60, (w - 120) * (0.8 - i * 0.12), 22, 11); g.fillStyle = alpha('#eaf4fb', 0.08); g.fill(); }
  });
  handUnder(g, cx, cy, PH.h);
} });

// s03 — "Aqui entra o Google Ads: ele mostra o anúncio da sua clínica"  o anúncio entra no topo da lista
registerShot('s03', { draw(g, t, info) {
  bgHome(g, t, 40);
  const tG = wt('google', info, 0.7), tA = wt('anncio', info, 2.4);
  const cx = E.W / 2, cy = E.H * 0.5;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    searchBar(g, x, y, w, 'dentista perto de mim', false);
    const slide = ease.outBack(prog(t, tA - 0.3, tA + 0.2)), shift = 200 * clamp(slide);
    for (let i = 0; i < 3; i++) result(g, x, y + 260 + i * 195 + shift, w, false, false, 1);
    if (slide > 0) result(g, x, y + 260 - (1 - clamp(slide)) * 120, w, true, t > tA + 0.2, slide);
  });
  handUnder(g, cx, cy, PH.h);
  stepBadge(g, '1 · GOOGLE ADS', ease.out(prog(t, tG - 0.1, tG + 0.25)));
} });

// s05 — "Ela toca no anúncio e cai na landing page:"
registerShot('s05', { draw(g, t, info) {
  bgHome(g, t, -40);
  const tT = wt('toca', info, 0.3), tC = wt('cai', info, 1.2), tL = wt('landing', info, 1.5);
  const cx = E.W / 2, cy = E.H * 0.5;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    if (t < tC) {
      searchBar(g, x, y, w, 'dentista perto de mim', false);
      result(g, x, y + 260, w, true, true, 1);
      for (let i = 1; i < 4; i++) result(g, x, y + 260 + i * 195, w, false, false, 1);
      const r = clamp((t - tT) / 0.45); if (t > tT) { g.strokeStyle = alpha('#ffffff', 1 - r); g.lineWidth = 6; g.beginPath(); g.arc(x + w / 2, y + 345, 30 + 90 * r, 0, 7); g.stroke(); }
    } else landing(g, x, y, w, h, t - tC, 99, 99);
  });
  handUnder(g, cx, cy, PH.h);
  stepBadge(g, '2 · LANDING PAGE', ease.out(prog(t, tL - 0.1, tL + 0.25)));
} });

// tela da landing page genérica: título, 3 dúvidas respondidas, botão verde de WhatsApp
export function landing(g, x, y, w, h, tp, tItems, tBtn, tTap = 99) {
  const ui = S().ui, k = ease.out(clamp(tp / 0.35));
  g.save(); g.globalAlpha *= k;
  g.fillStyle = '#0e2747'; g.fillRect(x, y, w, h);
  text(g, 'SUA CLÍNICA', x + 50, y + 110, { size: 26, color: alpha('#5bb8e8', 1), font: FONTS.ui, weight: 900, align: 'left', spacing: 3 });
  text(g, 'Avaliação', x + 50, y + 190, { size: 58, color: '#ffffff', font: FONTS.title, weight: 700, align: 'left' });
  text(g, 'perto de você', x + 50, y + 260, { size: 58, color: ui.gold, font: FONTS.title, weight: 700, align: 'left' });
  ['Como é a avaliação', 'Endereço e horário', 'Fotos da clínica'].forEach((s, i) => { const p = pop(tp, tItems + i * 0.25); if (p <= 0) return;
    g.save(); g.globalAlpha *= Math.min(1, p); const yy = y + 380 + i * 110;
    rr(g, x + 40, yy - 44, w - 80, 88, 22); g.fillStyle = alpha('#eaf4fb', 0.08); g.fill();
    ring(g, x + 90, yy, 22, 4, ui.good); seg(g, [[x + 80, yy], [x + 88, yy + 8], [x + 102, yy - 8]], 5, ui.good);
    text(g, s, x + 135, yy + 2, { size: 34, color: '#eaf4fb', font: FONTS.ui, weight: 800, align: 'left' }); g.restore(); });
  const pb = pop(tp, tBtn); if (pb > 0) { const pul = 1 + 0.04 * Math.sin(tp * 8), by = y + h - 190;
    g.save(); g.translate(x + w / 2, by); g.scale(pul * Math.min(1, pb), pul * Math.min(1, pb));
    rr(g, -(w - 100) / 2, -55, w - 100, 110, 55); g.fillStyle = '#1fae5b'; g.fill(); glow(g, 0, 0, 340, '#1fae5b', 0.25);
    text(g, 'Agendar pelo WhatsApp', 0, 4, { size: 38, color: '#ffffff', font: FONTS.ui, weight: 900 }); g.restore();
    if (tp > tTap) { const r = clamp((tp - tTap) / 0.45); g.strokeStyle = alpha('#ffffff', 1 - r); g.lineWidth = 6; g.beginPath(); g.arc(x + w / 2, by, 30 + 90 * r, 0, 7); g.stroke(); } }
  g.restore();
}

// s06 — "uma página feita para tirar as dúvidas dela e levar direto ao WhatsApp."
registerShot('s06', { draw(g, t, info) {
  bgHome(g, t, -60);
  const tD = wt('dvidas', info, 1.6), tL = wt('levar', info, 2.6), tW = wt('whatsapp', info, 3.5);
  const cx = E.W / 2, cy = E.H * 0.5 - 14 * ease.inOut(t / info.dur);
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => landing(g, x, y, w, h, t + 1, tD + 1, tL + 1, tW + 1));
  handUnder(g, cx, cy, PH.h);
  stepBadge(g, '2 · LANDING PAGE', 1);
} });
