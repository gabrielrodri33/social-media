import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SAFE} from '../../shared/formats';
import {C, DISPLAY, FONT, NexoraLogo} from './brand';
import {Hl, NxBackground} from './ui';
import {ChatOpenScreen, LandingScreen, MessyScreen, Phone, ResultsScreen, SearchScreen} from './Screens';

// Reel 1080×1920 (15 s, sem voz): o caminho do clique. Busca → anúncio → página confusa (sai) × landing (vira conversa) → final.
// Música entra no app (biblioteca liberada do Instagram); aqui só SFX baixos.
export type FunnelReelProps = {
  query: string;
  heads: [string, string, string, string]; // busca, clique, página ruim, landing
  highlights?: [string?, string?, string?, string?];
  bounce: string; // ex.: '← Voltou para o Google'
  finalTitle: string;
  finalHighlight?: string;
  cta: string;
};
export const FUNNEL_REEL_FRAMES = 450;
const T = {results: 80, tap: 112, messy: 140, bounce: 212, landing: 245, btnTap: 300, chat: 312, final: 365};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const FunnelReel: React.FC<FunnelReelProps> = (p) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phase = f < T.results ? 0 : f < T.messy ? 1 : f < T.landing ? 2 : 3;
  const starts = [0, T.results, T.messy, T.landing];
  const hk = spring({frame: f - starts[phase], fps, config: {damping: 16}});
  const phoneIn = spring({frame: f - 2, fps, config: {damping: 18}});
  const finalK = interpolate(f, [T.final, T.final + 14], [0, 1], cl);
  const typed = p.query.slice(0, Math.round(p.query.length * interpolate(f, [10, 62], [0, 1], cl)));
  const bounceK = interpolate(f, [T.bounce, T.bounce + 8], [0, 1], cl);
  const fk = (at: number) => spring({frame: f - at, fps, config: {damping: 16}});
  let screen: React.ReactNode;
  if (phase === 0) screen = <SearchScreen query={typed} caret={Math.floor(f / 8) % 2 === 0} />;
  else if (phase === 1) screen = <ResultsScreen query={p.query} tap={f >= T.tap ? interpolate(f, [T.tap, T.tap + 18], [0.01, 1], cl) : 0} />;
  else if (phase === 2) screen = <MessyScreen load={interpolate(f, [T.messy, T.bounce + 30], [0.05, 0.6], cl)} popup={f > T.messy + 30} />;
  else screen = f < T.chat
    ? <LandingScreen pulse={Math.abs(Math.sin((f - T.landing) / 6))} tap={f >= T.btnTap ? interpolate(f, [T.btnTap, T.btnTap + 12], [0.01, 1], cl) : 0} />
    : <ChatOpenScreen k={fk(T.chat + 2)} />;
  return (
    <AbsoluteFill>
      <NxBackground animate />
      <AbsoluteFill style={{opacity: 1 - finalK}}>
        <div style={{position: 'absolute', top: SAFE.story.top, left: SAFE.story.x, right: 170, fontFamily: DISPLAY, fontWeight: 700, fontSize: 72, lineHeight: 1.1,
          letterSpacing: -1.5, color: '#fff', opacity: hk, transform: `translateY(${(1 - hk) * 30}px)`}}>
          <Hl text={p.heads[phase]} highlight={p.highlights?.[phase]} />
        </div>
        <div style={{position: 'absolute', top: 660, left: (1080 - 170 + 90) / 2 - 290, opacity: phoneIn, transform: `translateY(${(1 - phoneIn) * 80}px)`}}>
          <Phone w={580} h={900}>
            {screen}
            {phase === 2 && bounceK > 0 && (
              <div style={{position: 'absolute', inset: 0, background: `rgba(2,5,12,${0.65 * bounceK})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{padding: '18px 30px', borderRadius: 999, background: '#ff6f61', color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 32,
                  transform: `scale(${0.7 + 0.3 * bounceK})`, opacity: bounceK}}>{p.bounce}</div>
              </div>
            )}
          </Phone>
        </div>
      </AbsoluteFill>
      {f >= T.final && (
        <AbsoluteFill style={{opacity: finalK, padding: `${SAFE.story.top}px 170px ${SAFE.story.bottom}px ${SAFE.story.x}px`, justifyContent: 'center'}}>
          <NexoraLogo variant="logo" theme="dark" height={110} />
          <div style={{marginTop: 70, fontFamily: DISPLAY, fontWeight: 700, fontSize: 80, lineHeight: 1.1, letterSpacing: -1.5, color: '#fff',
            transform: `translateY(${(1 - fk(T.final + 4)) * 30}px)`}}><Hl text={p.finalTitle} highlight={p.finalHighlight} /></div>
          <div style={{marginTop: 50, fontFamily: FONT, fontWeight: 600, fontSize: 38, color: C.sky, opacity: fk(T.final + 20)}}>{p.cta}</div>
        </AbsoluteFill>
      )}
      <Sequence from={T.tap} layout="none"><Audio src={staticFile('assets/nexora/audio/sfx/pop.wav')} volume={0.12} /></Sequence>
      <Sequence from={T.bounce} layout="none"><Audio src={staticFile('assets/nexora/audio/sfx/impact.wav')} volume={0.1} /></Sequence>
      <Sequence from={T.landing - 4} layout="none"><Audio src={staticFile('assets/nexora/audio/sfx/swish.wav')} volume={0.12} /></Sequence>
      <Sequence from={T.btnTap} layout="none"><Audio src={staticFile('assets/nexora/audio/sfx/pop.wav')} volume={0.12} /></Sequence>
      <Sequence from={T.chat} layout="none"><Audio src={staticFile('assets/nexora/audio/sfx/ding.wav')} volume={0.1} /></Sequence>
    </AbsoluteFill>
  );
};
