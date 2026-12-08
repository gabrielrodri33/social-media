import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';
import {FPS, SAFE} from '../../shared/formats';
import {SANS, SERIF, V} from './brand';

// Reel de produto VELPORA (1080×1920, fundo cream). Cenas de texto ou de mídia num cartão.
// Mídia SÓ do produto real vendido (foto do fornecedor autorizada ou vídeo fiel a ela). Nunca vídeo que mude o produto.
// Texto até x ≤ 910 (margem direita 170 px: ícones do Reels). Sem logo até chegar o arquivo de produção. Sem preço, prazo ou alegação (BRAND.md).
export type ProductScene = {
  eyebrow?: string;
  title: string;
  emphasis?: string;
  body?: string;
  media?: {type: 'video' | 'image'; src: string; startFrom?: number; fit?: 'cover' | 'contain'; bg?: string};
  cta?: string;
  seconds?: number;
};
export type ProductReelProps = {scenes: ProductScene[]; footer?: string};

const DEFAULT_SECONDS = 3.2;
const framesOf = (s: ProductScene) => Math.round((s.seconds ?? DEFAULT_SECONDS) * FPS);

export const calculateProductReelMetadata: CalculateMetadataFunction<ProductReelProps> = ({props}) => ({
  durationInFrames: props.scenes.reduce((n, s) => n + framesOf(s), 0),
});

const Title: React.FC<{title: string; emphasis?: string; size: number}> = ({title, emphasis, size}) => {
  const parts = emphasis && title.includes(emphasis) ? title.split(emphasis) : null;
  return (
    <div style={{fontFamily: SERIF, fontWeight: 500, fontSize: size, lineHeight: 1.08, letterSpacing: -1, color: V.forest, whiteSpace: 'pre-line'}}>
      {parts ? <>{parts[0]}<span style={{fontStyle: 'italic', color: V.caramel}}>{emphasis}</span>{parts[1]}</> : title}
    </div>
  );
};

const Scene: React.FC<{s: ProductScene; dur: number; last: boolean; footer: string}> = ({s, dur, last, footer}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 200}, durationInFrames: 18});
  const exit = last ? 1 : interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const textIn = spring({frame: f - 6, fps, config: {damping: 200}, durationInFrames: 18});
  const zoom = interpolate(f, [0, dur], [1.0, 1.06]);
  const m = s.media;
  return (
    <AbsoluteFill style={{opacity: exit, padding: `${SAFE.story.top}px ${SAFE.story.x}px ${SAFE.story.bottom}px`, display: 'flex', flexDirection: 'column',
      justifyContent: m ? 'flex-start' : 'center'}}>
      {m && (
        <div style={{height: 900, borderRadius: 36, overflow: 'hidden', background: m.bg ?? '#FFFFFF', boxShadow: '0 24px 60px rgba(31,59,46,.16)',
          opacity: enter, transform: `translateY(${(1 - enter) * 40}px)`}}>
          {m.type === 'video'
            ? <OffthreadVideo src={staticFile(m.src)} startFrom={Math.round((m.startFrom ?? 0) * fps)} muted
                style={{width: '100%', height: '100%', objectFit: m.fit ?? 'cover'}} />
            : <Img src={staticFile(m.src)} style={{width: '100%', height: '100%', objectFit: m.fit ?? 'contain', transform: `scale(${zoom})`}} />}
        </div>
      )}
      <div style={{maxWidth: 820, marginTop: m ? 64 : 0, opacity: textIn, transform: `translateY(${(1 - textIn) * 30}px)`}}>
        {s.eyebrow && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: V.forest, opacity: 0.8, marginBottom: 26}}>{s.eyebrow}</div>}
        <div style={{width: 64, height: 3, background: V.caramel, marginBottom: 28}} />
        <Title title={s.title} emphasis={s.emphasis} size={m ? 84 : 104} />
        {s.body && <div style={{marginTop: 24, fontFamily: SANS, fontWeight: 500, fontSize: 38, lineHeight: 1.4, color: V.forest, opacity: 0.85}}>{s.body}</div>}
        {s.cta && <div style={{marginTop: 44, display: 'inline-block', padding: '18px 38px', borderRadius: 999, border: `2px solid ${V.forest}`, fontFamily: SANS,
          fontWeight: 600, fontSize: 36, letterSpacing: 2, color: V.forest}}>{s.cta}</div>}
      </div>
      {last && <div style={{marginTop: 'auto', fontFamily: SANS, fontWeight: 500, fontSize: 34, letterSpacing: 1, color: V.forest, opacity: 0.8,
        position: 'absolute', left: SAFE.story.x, right: 170, bottom: SAFE.story.bottom}}>{footer}</div>}
    </AbsoluteFill>
  );
};

export const ProductReel: React.FC<ProductReelProps> = ({scenes, footer = 'Care Beyond Expectations.'}) => {
  let from = 0;
  return (
    <AbsoluteFill style={{background: V.cream}}>
      {scenes.map((s, i) => {
        const dur = framesOf(s);
        const el = (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <Scene s={s} dur={dur} last={i === scenes.length - 1} footer={footer} />
          </Sequence>
        );
        from += dur;
        return el;
      })}
    </AbsoluteFill>
  );
};
