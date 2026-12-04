import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SAFE} from '../../shared/formats';
import {C, DISPLAY, FONT, NexoraLogo} from './brand';
import {Hl, NxBackground} from './ui';

// Feed estático 1080×1350 (margem de grid): pergunta + frase-resposta + pares "✕ isto → ✓ aquilo" + rodapé.
// Criado em 2026-12-04 para "Google Ads é caro?".
export type SwapCardProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  lead?: string;
  leadHighlight?: string;
  rows: {bad: string; good: string}[];
  footer?: string;
};

const RED = '#ff8f84';

const Mark: React.FC<{good: boolean}> = ({good}) => (
  <div style={{flex: 'none', width: 46, height: 46, borderRadius: '50%', border: `3px solid ${good ? C.cyan : '#ff6f61'}`, color: good ? C.cyan : RED,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26}}>{good ? '✓' : '✕'}</div>
);

export const SwapCard: React.FC<SwapCardProps> = ({eyebrow, title, highlight, lead, leadHighlight, rows, footer}) => (
  <AbsoluteFill>
    <NxBackground />
    <AbsoluteFill style={{padding: `${SAFE.feedGrid.top}px ${SAFE.feedGrid.x}px ${SAFE.feedGrid.bottom}px`, flexDirection: 'column'}}>
      <NexoraLogo variant="logo" theme="dark" height={56} />
      {eyebrow && <div style={{marginTop: 24, fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: 3, color: C.cyan}}>{eyebrow}</div>}
      <div style={{marginTop: 10, fontFamily: DISPLAY, fontWeight: 800, fontSize: 76, lineHeight: 1.04, letterSpacing: -2, color: '#fff'}}>
        <Hl text={title} highlight={highlight} />
      </div>
      {lead && <div style={{marginTop: 14, fontFamily: FONT, fontWeight: 600, fontSize: 38, lineHeight: 1.25, color: C.ice}}><Hl text={lead} highlight={leadHighlight} /></div>}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, margin: '30px 0 26px'}}>
        {rows.map((r, i) => (
          <div key={i} style={{background: 'rgba(234,244,251,0.06)', border: '2px solid rgba(91,184,232,0.28)', borderRadius: 26, padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 10}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: RED}}>
              <Mark good={false} /><span style={{textDecoration: 'line-through', textDecorationThickness: 2, textDecorationColor: 'rgba(255,143,132,0.6)'}}>{r.bad}</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: '#fff'}}>
              <Mark good /><span>{r.good}</span>
            </div>
          </div>
        ))}
      </div>
      {footer && <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 34, lineHeight: 1.25, color: C.sky}}>{footer}</div>}
    </AbsoluteFill>
  </AbsoluteFill>
);
