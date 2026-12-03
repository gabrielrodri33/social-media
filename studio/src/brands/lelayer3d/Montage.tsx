import React from 'react';
import {AbsoluteFill, CalculateMetadataFunction, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SAFE} from '../../shared/formats';
import {L, L_DISPLAY, L_FONT} from './brand';

// Reel 1080×1920: cortes de vídeos reais + rótulos + card final. Áudio original mudo (música entra no app).
// src .jpg/.png = foto (zoom lento); rate = velocidade do vídeo (ex.: 3 = timelapse); focus = object-position.
export type MontageClip = {src: string; from: number; dur: number; label?: string; sub?: string; title?: string; rate?: number; focus?: string; fit?: 'cover' | 'contain'};
// overlayTitle: título fixo por cima dos cortes (não repete a cada corte), some com efeito após overlayDur segundos.
export type MontageProps = {clips: MontageClip[]; endTitle: string; endLines: string[]; cta: string; handle: string; endDur?: number; overlayTitle?: string; overlayDur?: number};
const FPS = 30;
export const calculateMontageMetadata: CalculateMetadataFunction<MontageProps> = ({props}) => ({
  durationInFrames: Math.round((props.clips.reduce((a, c) => a + c.dur, 0) + (props.endDur ?? 3.5)) * FPS),
});
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Clip: React.FC<{c: MontageClip; frames: number}> = ({c, frames}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const z = interpolate(f, [0, frames], [1.0, 1.07]);
  const s = spring({frame: f - 3, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{background: L.black}}>
      <AbsoluteFill style={{transform: `scale(${z})`}}>
        {/\.(jpe?g|png|webp)$/i.test(c.src)
          ? (c.fit === 'contain'
            ? <><Img src={staticFile(c.src)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(.45)', transform: 'scale(1.15)'}} />
                <Img src={staticFile(c.src)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'contain'}} /></>
            : <Img src={staticFile(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.focus ?? '50% 50%'}} />)
          : <OffthreadVideo src={staticFile(c.src)} trimBefore={Math.round(c.from * fps)} playbackRate={c.rate ?? 1} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.focus ?? '50% 50%'}} />}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,7,11,.55) 0%, transparent 28%, transparent 62%, rgba(5,7,11,.7) 100%)'}} />
      {c.title && (
        <div style={{position: 'absolute', top: SAFE.story.top, left: SAFE.story.x, right: 170, fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 84, lineHeight: 1.05,
          color: L.white, textShadow: '0 6px 30px rgba(0,0,0,.7)', opacity: s, transform: `translateY(${(1 - s) * 30}px)`}}>{c.title}</div>
      )}
      {c.label && (
        <div style={{position: 'absolute', bottom: SAFE.story.bottom + 40, left: SAFE.story.x, right: 170, opacity: s, transform: `translateY(${(1 - s) * 24}px)`}}>
          <div style={{fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 70, color: L.white, textShadow: '0 4px 24px rgba(0,0,0,.8)'}}>{c.label}</div>
          {c.sub && <div style={{marginTop: 14, display: 'inline-block', padding: '10px 26px', borderRadius: 999, background: L.glow, color: '#fff',
            fontFamily: L_FONT, fontWeight: 600, fontSize: 38, boxShadow: `0 0 40px ${L.glow}88`}}>{c.sub}</div>}
        </div>
      )}
    </AbsoluteFill>
  );
};

// Entra subindo; sai letra por letra (sobe, desfoca e some), em ~0,7 s.
const OverlayTitle: React.FC<{text: string; frames: number}> = ({text, frames}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inS = spring({frame: f - 3, fps, config: {damping: 16}});
  const exitStart = frames - Math.round(0.7 * fps);
  const chars = [...text];
  return (
    <div style={{position: 'absolute', top: SAFE.story.top, left: SAFE.story.x, right: 170, fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 84, lineHeight: 1.05,
      color: L.white, textShadow: '0 6px 30px rgba(0,0,0,.7)', opacity: inS, transform: `translateY(${(1 - inS) * 30}px)`}}>
      {chars.map((ch, i) => {
        const o = spring({frame: f - exitStart - i * 0.8, fps, config: {damping: 200}, durationInFrames: 12});
        return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: 1 - o, transform: `translateY(${-o * 50}px)`, filter: `blur(${o * 10}px)`}}>{ch}</span>;
      })}
    </div>
  );
};

const End: React.FC<Pick<MontageProps, 'endTitle' | 'endLines' | 'cta' | 'handle'>> = ({endTitle, endLines, cta, handle}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const k = (at: number) => spring({frame: f - at, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${L.deep} 0%, ${L.black} 70%)`,
      padding: `${SAFE.story.top}px 170px ${SAFE.story.bottom}px ${SAFE.story.x}px`, justifyContent: 'center'}}>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 1300 + i * 26, height: 10, background: L.blue, opacity: 0.12 + i * 0.05}} />)}
      <div style={{fontFamily: L_DISPLAY, fontWeight: 800, fontSize: 86, lineHeight: 1.05, color: L.white, opacity: k(2), transform: `translateY(${(1 - k(2)) * 30}px)`}}>{endTitle}</div>
      <div style={{marginTop: 46, display: 'flex', flexDirection: 'column', gap: 18}}>
        {endLines.map((ln, i) => (
          <div key={i} style={{fontFamily: L_FONT, fontWeight: 600, fontSize: 44, color: L.white, opacity: k(8 + i * 5), transform: `translateX(${(1 - k(8 + i * 5)) * -30}px)`}}>
            <span style={{color: L.glow, marginRight: 14}}>●</span>{ln}</div>
        ))}
      </div>
      <div style={{marginTop: 56, alignSelf: 'flex-start', padding: '22px 44px', borderRadius: 999, background: L.glow, color: '#fff', fontFamily: L_DISPLAY, fontWeight: 800,
        fontSize: 50, boxShadow: `0 0 60px ${L.glow}99`, opacity: k(26), transform: `scale(${0.8 + 0.2 * k(26)})`, transformOrigin: 'left center'}}>{cta}</div>
      <div style={{marginTop: 30, fontFamily: L_FONT, fontWeight: 600, fontSize: 36, color: '#9fc4ef', opacity: k(32)}}>{handle}</div>
    </AbsoluteFill>
  );
};

export const Montage: React.FC<MontageProps> = ({clips, endTitle, endLines, cta, handle, endDur = 3.5, overlayTitle, overlayDur = 4}) => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: L.black}}>
      {clips.map((c, i) => {
        const frames = Math.round(c.dur * FPS), from = at; at += frames;
        return <Sequence key={i} from={from} durationInFrames={frames}><Clip c={c} frames={frames} /></Sequence>;
      })}
      {overlayTitle && <Sequence from={0} durationInFrames={Math.round(overlayDur * FPS)}><OverlayTitle text={overlayTitle} frames={Math.round(overlayDur * FPS)} /></Sequence>}
      {endDur > 0 && <Sequence from={at} durationInFrames={Math.round(endDur * FPS)}><End endTitle={endTitle} endLines={endLines} cta={cta} handle={handle} /></Sequence>}
    </AbsoluteFill>
  );
};
