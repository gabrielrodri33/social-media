// sets/reception.js — recepção da clínica de dia: balcão, monitor, placa com dente (ícone genérico), janela clara.
import { E, V, S, mood, layer, rr, seg, circle, linGrad, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const recGround = () => E.H * V(0.8, 0.68);
export function counterFront(g, CX, GY, M) {      // balcão na frente da recepcionista (desenhar DEPOIS dela)
  const w = V(900, 760), h = V(140, 150), x = CX - w / 2 + V(60, 40);
  rr(g, x, GY - h, w, h, 14); g.fillStyle = shade(M.wall, 0.15); g.fill();
  g.fillStyle = shade(M.wall, 0.4); g.fillRect(x - 10, GY - h - 14, w + 20, 18);
  g.fillStyle = alpha(S().ui.gold, 0.8); g.fillRect(x + 30, GY - h + 40, w - 60, 4);
  // monitor de costas para a câmera
  rr(g, CX + V(170, 150), GY - h - V(130, 130), V(180, 160), V(115, 115), 10); g.fillStyle = shade(M.dark, -0.2); g.fill();
  seg(g, [[CX + V(260, 230), GY - h - 18], [CX + V(260, 230), GY - h - 4]], 10, shade(M.dark, -0.2));
}
export function reception(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorCool'), GY = recGround(), CX = E.W / 2;
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [M.dark, shade(M.wall, 0.05)]); g.fillRect(-E.W * 1.5, -E.H, E.W * 4, GY + E.H);
    const wx = CX - V(620, 470), wy = GY - V(640, 1020), ww = V(420, 360), wh = V(420, 560);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, rows: 3, frame: shade(M.wall, -0.5), bar: 9, blinds: 6 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, mood('golden').sky); g.fillRect(x, y, w, h);
      FX.sun(g, x + w * 0.3, y + h * 0.3, 34, '#fffaf0', M.key, 4);
      FX.skyline(g, { x, y: y + h, w, maxH: h * 0.5, color: alpha(shade(M.wall, -0.5), 0.85), windowColor: alpha(M.practical, 0.5), seed: 3 });
    });
    // placa da clínica: dente genérico + texto
    const px = CX + V(330, 230), py = GY - V(700, 1050);
    rr(g, px - 130, py - 80, 260, 160, 20); g.fillStyle = shade(M.wall, -0.35); g.fill();
    glow(g, px, py, 200, M.practical, 0.2);
    g.strokeStyle = S().ui.gold; g.lineWidth = 6; g.beginPath();
    g.moveTo(px - 30, py - 40); g.quadraticCurveTo(px, py - 52, px + 30, py - 40); g.quadraticCurveTo(px + 44, py - 10, px + 26, py + 34);
    g.quadraticCurveTo(px + 14, py + 50, px + 6, py + 16); g.lineTo(px - 6, py + 16); g.quadraticCurveTo(px - 14, py + 50, px - 26, py + 34);
    g.quadraticCurveTo(px - 44, py - 10, px - 30, py - 40); g.stroke();
    FX.clock(g, CX - V(40, 0), GY - V(760, 1150), V(44, 50), 10 * 3600 + t * 20, { face: '#eaf4fb' });
  });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 600, [shade(M.floor, 0.15), M.dark]); g.fillRect(-E.W * 1.5, GY - 10, E.W * 4, E.H * 2);
    FX.floorLines(g, GY, GY + 700, 'rgba(0,0,0,.22)', 0.07);
    FX.pool(g, CX - V(200, 120), GY + 40, V(600, 500), 90, M.key, 0.16);
  });
  return { GY, CX, M };
}
