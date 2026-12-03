import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SAFE} from '../../shared/formats';
import {SANS, SERIF, V} from './brand';

// Story 1080×1920 com espaço livre (faixa central) para a figurinha de enquete colocada no app.
export type PollStoryProps = {eyebrow: string; question: string; emphasis?: string; badges?: string[]; footer?: string};

export const PollStory: React.FC<PollStoryProps> = ({eyebrow, question, emphasis, badges = [], footer}) => {
  const parts = emphasis && question.includes(emphasis) ? question.split(emphasis) : null;
  return (
    <AbsoluteFill style={{background: V.cream, padding: `${SAFE.story.top}px ${SAFE.story.x}px ${SAFE.story.bottom}px`}}>
      <div style={{position: 'absolute', inset: 44, border: `2px solid ${V.sand}`, borderRadius: 8}} />
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, letterSpacing: 6, color: V.forest, opacity: 0.7}}>{eyebrow}</div>
      <div style={{width: 64, height: 3, background: V.caramel, margin: '40px 0'}} />
      <div style={{fontFamily: SERIF, fontWeight: 500, fontSize: 96, lineHeight: 1.1, letterSpacing: -1, color: V.forest}}>
        {parts ? <>{parts[0]}<span style={{fontStyle: 'italic', color: V.caramel}}>{emphasis}</span>{parts[1]}</> : question}
      </div>
      {/* faixa livre para a figurinha de enquete */}
      <div style={{flex: 1}} />
      {badges.length > 0 && (
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 50}}>
          {badges.map((b) => <Img key={b} src={staticFile(`assets/velpora/destaques/${b}.png`)} style={{width: 270, height: 270}} />)}
        </div>
      )}
      {footer && <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 36, letterSpacing: 1, color: V.forest, opacity: 0.8, textAlign: 'center', marginBottom: 30}}>{footer}</div>}
    </AbsoluteFill>
  );
};
