import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SAFE} from '../../shared/formats';
import {L, L_DISPLAY, L_FONT} from './brand';

// Carrossel 1080×1350 com FOTOS REAIS (nunca imagem gerada). Foco da foto: fx/fy (0–1, centro da peça na foto) + zoom.
export type Photo = {src: string; fx?: number; fy?: number; zoom?: number; w?: number; h?: number};
export type PhotoSlideProps = {
  kind: 'cover' | 'item' | 'combo' | 'prices' | 'grid' | 'bundle';
  index: number; total: number;
  photo?: Photo; photos?: Photo[];
  eyebrow?: string; title: string; sub?: string; price?: string;
  lines?: string[]; note?: string; cta?: string;
  tiles?: (Photo & {label: string})[]; // grid / bundle
  tileText?: string; // grid: texto do último quadro (sem foto)
  was?: string; // bundle: total separado (ex.: 'R$ 84,96')
  wasDetail?: string; // bundle: conta do total separado
  save?: string; // bundle: selo de diferença (ex.: 'R$ 14,97 a menos')
};

const Framed: React.FC<{p: Photo; w: number; h: number; r?: number}> = ({p, w, h, r = 36}) => {
  const nw = p.w ?? 960, nh = p.h ?? 1280, zoom = p.zoom ?? 1, fx = p.fx ?? 0.5, fy = p.fy ?? 0.5;
  const base = Math.max(w / nw, h / nh) * zoom, dw = nw * base, dh = nh * base;
  const left = Math.min(0, Math.max(w - dw, w / 2 - fx * dw)), top = Math.min(0, Math.max(h - dh, h / 2 - fy * dh));
  return (
    <div style={{width: w, height: h, borderRadius: r, overflow: 'hidden', position: 'relative', boxShadow: `0 30px 80px rgba(0,0,0,.6), 0 0 0 3px ${L.glow}55`}}>
      <Img src={staticFile(p.src)} style={{position: 'absolute', left, top, width: dw, height: dh}} />
    </div>
  );
};

const Layers: React.FC = () => (
  <div style={{position: 'absolute', right: -40, bottom: 110, display: 'flex', flexDirection: 'column', gap: 10, opacity: 0.35}}>
    {[220, 260, 300].map((w, i) => <div key={i} style={{width: w, height: 16, borderRadius: 8, background: L.blue, alignSelf: 'flex-end'}} />)}
  </div>
);

export const PhotoSlide: React.FC<PhotoSlideProps> = (p) => {
  const x = p.kind === 'cover' || p.kind === 'bundle' ? SAFE.feedGrid.x : SAFE.feed.x;
  const W = 1080 - 2 * x;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, ${L.deep} 0%, ${L.black} 75%)`}}>
      <Layers />
      <AbsoluteFill style={{padding: `${SAFE.feed.top - 30}px ${x}px ${SAFE.feed.bottom - 30}px`, display: 'flex', flexDirection: 'column'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: L_FONT, fontWeight: 600, fontSize: 26, color: '#9fc4ef', letterSpacing: 2}}>
          <span>@le.layer3d</span><span>{p.total > 1 ? `${p.index}/${p.total}` : ''}</span>
        </div>
        {(p.kind === 'cover' || p.kind === 'item') && p.photo && (
          <>
            <div style={{marginTop: 22}}><Framed p={p.photo} w={W} h={p.kind === 'cover' ? 720 : 800} /></div>
            <div style={{marginTop: 34, flex: 1, display: 'flex', flexDirection: 'column'}}>
              {p.eyebrow && <div style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: L.glow}}>{p.eyebrow}</div>}
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20}}>
                <div style={{fontFamily: L_DISPLAY, fontWeight: 800, fontSize: p.kind === 'cover' ? 76 : 72, lineHeight: 1.05, color: L.white}}>{p.title}</div>
                {p.price && <div style={{flex: 'none', padding: '16px 30px', borderRadius: 999, background: L.glow, color: '#fff', fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 46,
                  boxShadow: `0 0 40px ${L.glow}88`}}>{p.price}</div>}
              </div>
              {p.sub && <div style={{marginTop: 14, fontFamily: L_FONT, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: '#c9d8ea'}}>{p.sub}</div>}
              <div style={{flex: 1}} />
              <div style={{alignSelf: 'flex-end', fontFamily: L_FONT, fontWeight: 600, fontSize: 28, color: '#9fc4ef'}}>{p.index < p.total ? 'Arraste →' : ''}</div>
            </div>
          </>
        )}
        {p.kind === 'combo' && p.photos && (
          <>
            <div style={{marginTop: 22, display: 'flex', gap: 24}}>
              {p.photos.map((ph, i) => <Framed key={i} p={ph} w={p.photos!.length === 1 ? W : (W - 24) / 2} h={p.photos!.length === 1 ? 800 : 620} r={30} />)}
            </div>
            <div style={{marginTop: 38, fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 70, lineHeight: 1.05, color: L.white}}>{p.title}</div>
            {p.sub && <div style={{marginTop: 16, fontFamily: L_FONT, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: '#c9d8ea'}}>{p.sub}</div>}
            <div style={{flex: 1}} />
            <div style={{alignSelf: 'flex-end', fontFamily: L_FONT, fontWeight: 600, fontSize: 28, color: '#9fc4ef'}}>Arraste →</div>
          </>
        )}
        {p.kind === 'grid' && p.tiles && (
          <>
            {p.eyebrow && <div style={{marginTop: 24, fontFamily: L_FONT, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: L.glow}}>{p.eyebrow}</div>}
            <div style={{marginTop: 8, fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 66, lineHeight: 1.05, color: L.white}}>{p.title}</div>
            <div style={{marginTop: 26, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
              {p.tiles.map((t, i) => (
                <div key={i} style={{position: 'relative'}}>
                  <Framed p={t} w={(W - 20) / 2} h={250} r={26} />
                  <div style={{position: 'absolute', left: 16, bottom: 14, padding: '6px 16px', borderRadius: 999, background: 'rgba(5,7,11,.75)', fontFamily: L_FONT,
                    fontWeight: 600, fontSize: 26, color: L.white}}>{t.label}</div>
                </div>
              ))}
              {p.tileText && (
                <div style={{height: 250, borderRadius: 26, background: L.glow, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                  fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 46, lineHeight: 1.1, color: '#fff', boxShadow: `0 0 50px ${L.glow}77`, padding: 20, whiteSpace: 'pre-line'}}>{p.tileText}</div>
              )}
            </div>
            <div style={{flex: 1}} />
            <div style={{alignSelf: 'flex-end', fontFamily: L_FONT, fontWeight: 600, fontSize: 28, color: '#9fc4ef'}}>{p.index < p.total ? 'Arraste →' : ''}</div>
          </>
        )}
        {p.kind === 'bundle' && p.tiles && (
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            {p.eyebrow && <div style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: L.glow}}>{p.eyebrow}</div>}
            <div style={{marginTop: 8, fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 62, lineHeight: 1.05, color: L.white}}>{p.title}</div>
            <div style={{marginTop: 30, display: 'flex', gap: 12}}>
              {p.tiles.map((t, i) => (
                <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
                  <Framed p={t} w={(W - 12 * (p.tiles!.length - 1)) / p.tiles!.length} h={270} r={20} />
                  <div style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 22, color: '#c9d8ea', textAlign: 'center'}}>{t.label}</div>
                </div>
              ))}
            </div>
            {p.was && (
              <div style={{marginTop: 34, fontFamily: L_FONT, fontSize: 32, color: '#9fb2c8'}}>
                Separado: <span style={{textDecoration: 'line-through', textDecorationColor: '#ff6f61', textDecorationThickness: 4}}>{p.was}</span>
                {p.wasDetail && <div style={{marginTop: 6, fontSize: 24, color: '#7f93ab'}}>{p.wasDetail}</div>}
              </div>
            )}
            <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap'}}>
              <div style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 34, color: L.white}}>Conjunto completo:</div>
              {p.price && <div style={{padding: '14px 32px', borderRadius: 999, background: L.glow, color: '#fff', fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 60,
                boxShadow: `0 0 50px ${L.glow}88`}}>{p.price}</div>}
            </div>
            {p.save && <div style={{marginTop: 20, alignSelf: 'flex-start', padding: '10px 24px', borderRadius: 12, border: `2px solid ${L.glow}`, fontFamily: L_DISPLAY,
              fontWeight: 800, fontSize: 34, color: '#9fd0ff'}}>{p.save}</div>}
            {p.cta && <div style={{marginTop: 34, fontFamily: L_FONT, fontWeight: 600, fontSize: 32, color: L.white}}>{p.cta}</div>}
          </div>
        )}
        {p.kind === 'prices' && (
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            {p.eyebrow && <div style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: L.glow}}>{p.eyebrow}</div>}
            <div style={{marginTop: 14, fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 74, lineHeight: 1.05, color: L.white}}>{p.title}</div>
            {p.price && <div style={{marginTop: 26, alignSelf: 'flex-start', padding: '18px 36px', borderRadius: 999, background: L.glow, color: '#fff', fontFamily: L_DISPLAY,
              fontWeight: 800, fontSize: 64, boxShadow: `0 0 50px ${L.glow}88`}}>{p.price}</div>}
            {p.sub && <div style={{marginTop: 18, fontFamily: L_FONT, fontWeight: 600, fontSize: 32, lineHeight: 1.35, color: '#c9d8ea'}}>{p.sub}</div>}
            <div style={{marginTop: 46, display: 'flex', flexDirection: 'column', gap: 16}}>
              {(p.lines ?? []).map((ln, i) => <div key={i} style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 40, color: L.white}}><span style={{color: L.glow, marginRight: 14}}>●</span>{ln}</div>)}
            </div>
            {p.note && <div style={{marginTop: 28, fontFamily: L_FONT, fontSize: 30, color: '#9fc4ef'}}>{p.note}</div>}
            {p.cta && <div style={{marginTop: 50, alignSelf: 'flex-start', padding: '22px 44px', borderRadius: 999, border: `3px solid ${L.glow}`, color: L.white,
              fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 46}}>{p.cta}</div>}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
