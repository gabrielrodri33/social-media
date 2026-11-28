import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SAFE} from '../../shared/formats';
import {C, DISPLAY, FONT, NexoraLogo} from './brand';
import {Hl, NxBackground} from './ui';
import {LandingScreen, MessyScreen, Phone} from './Screens';

// Feed estático 1080×1350 (margem de grid): título + dois celulares lado a lado (página confusa × landing page).
export type CompareCardProps = {title: string; highlight?: string; badLabel: string; goodLabel: string; footer?: string};

export const CompareCard: React.FC<CompareCardProps> = ({title, highlight, badLabel, goodLabel, footer = 'Fale com a Nexora · link na bio'}) => {
  const u = 0.6;
  const col = (label: string, good: boolean, screen: React.ReactNode) => (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      <Phone w={360} h={560} u={u}>{screen}</Phone>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: good ? C.cyan : '#ff8f84'}}>
        <div style={{width: 40, height: 40, borderRadius: '50%', border: `3px solid ${good ? C.cyan : '#ff6f61'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>{good ? '✓' : '✕'}</div>
        {label}
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <NxBackground />
      <AbsoluteFill style={{padding: `${SAFE.feedGrid.top}px ${SAFE.feedGrid.x}px ${SAFE.feedGrid.bottom}px`, flexDirection: 'column'}}>
        <NexoraLogo variant="logo" theme="dark" height={70} />
        <div style={{marginTop: 34, fontFamily: DISPLAY, fontWeight: 700, fontSize: 56, lineHeight: 1.1, letterSpacing: -1.5, color: '#fff'}}><Hl text={title} highlight={highlight} /></div>
        <div style={{flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          {col(badLabel, false, <MessyScreen u={u} load={0.45} />)}
          {col(goodLabel, true, <LandingScreen u={u} />)}
        </div>
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.sky}}>{footer}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
