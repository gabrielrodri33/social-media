import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SAFE} from '../../shared/formats';
import {SANS, SERIF, V} from './brand';

// Carrossel VELPORA 1080×1350 (cream + Playfair). Fotos Unsplash só de lifestyle (nunca como produto).
export type VelporaSlideProps = {
  kind: 'cover' | 'line' | 'close';
  index: number; total: number;
  eyebrow?: string; title: string; emphasis?: string; sub?: string; body?: string;
  photo?: string; focus?: string; cta?: string; fit?: 'cover' | 'contain'; photoBg?: string;
  items?: {n: number; text: string}[]; // checklist numerado (sem foto)
};

const Title: React.FC<{title: string; emphasis?: string; size: number}> = ({title, emphasis, size}) => {
  const parts = emphasis && title.includes(emphasis) ? title.split(emphasis) : [title];
  return (
    <div style={{fontFamily: SERIF, fontWeight: 500, fontSize: size, lineHeight: 1.08, letterSpacing: -1, color: V.forest}}>
      {parts.length === 2 ? <>{parts[0]}<span style={{fontStyle: 'italic', color: V.caramel}}>{emphasis}</span>{parts[1]}</> : title}
    </div>
  );
};

export const VelporaSlide: React.FC<VelporaSlideProps> = (p) => {
  const x = p.kind === 'cover' ? SAFE.feedGrid.x : SAFE.feed.x;
  return (
    <AbsoluteFill style={{background: V.cream, padding: `${SAFE.feed.top - 30}px ${x}px ${SAFE.feed.bottom - 30}px`, display: 'flex', flexDirection: 'column'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 5, color: V.forest, opacity: 0.8}}>
        <span>{p.eyebrow ?? 'VELPORA'}</span><span>{p.total > 1 ? `${p.index}/${p.total}` : ''}</span>
      </div>
      {p.photo && (
        <div style={{marginTop: 24, height: p.kind === 'cover' ? 600 : 640, borderRadius: 28, overflow: 'hidden', boxShadow: '0 20px 50px rgba(31,59,46,.18)', background: p.photoBg ?? '#FFFFFF'}}>
          <Img src={staticFile(p.photo)} style={{width: '100%', height: '100%', objectFit: p.fit ?? 'cover', objectPosition: p.focus ?? '50% 50%'}} />
        </div>
      )}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: p.photo ? 'flex-start' : 'center', marginTop: p.photo ? 40 : 0}}>
        <div style={{width: 64, height: 3, background: V.caramel, marginBottom: 26}} />
        <Title title={p.title} emphasis={p.emphasis} size={p.kind === 'close' ? 88 : p.kind === 'cover' ? 84 : 76} />
        {p.sub && <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: V.forest, opacity: 0.8}}>{p.sub}</div>}
        {p.body && <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: 1.4, color: V.forest, opacity: 0.85}}>{p.body}</div>}
        {p.items && <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 26}}>
          {p.items.map((it) => (
            <div key={it.n} style={{display: 'flex', gap: 26, alignItems: 'flex-start'}}>
              <div style={{flex: 'none', width: 68, height: 68, borderRadius: 999, border: `3px solid ${V.caramel}`, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 38, color: V.forest}}>{it.n}</div>
              <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: 1.35, color: V.forest, paddingTop: 8}}>{it.text}</div>
            </div>
          ))}
        </div>}
        {p.cta && <div style={{marginTop: 40, alignSelf: 'flex-start', padding: '16px 34px', borderRadius: 999, border: `2px solid ${V.forest}`, fontFamily: SANS,
          fontWeight: 600, fontSize: 34, letterSpacing: 2, color: V.forest}}>{p.cta}</div>}
      </div>
      <div style={{alignSelf: 'flex-end', fontFamily: SANS, fontWeight: 500, fontSize: 34, letterSpacing: 1, color: V.forest, opacity: 0.8}}>
        {p.index < p.total ? 'Swipe →' : 'Care Beyond Expectations.'}
      </div>
    </AbsoluteFill>
  );
};

// Story 1080×1920 com espaço livre embaixo para a figurinha (enquete/quiz) colocada no app.
export type VelporaStoryProps = {eyebrow?: string; title: string; emphasis?: string; body?: string};
export const VelporaStory: React.FC<VelporaStoryProps> = ({eyebrow, title, emphasis, body}) => (
  <AbsoluteFill style={{background: V.cream, padding: `${SAFE.story.top}px ${SAFE.story.x}px ${SAFE.story.bottom}px`}}>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: V.forest, opacity: 0.8}}>{eyebrow ?? 'VELPORA'}</div>
    <div style={{marginTop: 60}}><div style={{width: 64, height: 3, background: V.caramel, marginBottom: 30}} /><Title title={title} emphasis={emphasis} size={92} /></div>
    {body && <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 500, fontSize: 36, lineHeight: 1.4, color: V.forest, opacity: 0.85}}>{body}</div>}
  </AbsoluteFill>
);
