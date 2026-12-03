import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FEED_SQUARE, SAFE} from '../../shared/formats';
import {SANS, SERIF, V} from './brand';

// Carrossel de marca (feed 1080×1350, conteúdo no quadrado central 1080×1080).
// badges = recortes das capas de destaque oficiais (assets/velpora/destaques/*.png). Nunca redesenhar.
// index 1 (capa) usa a margem do grid do perfil (SAFE.feedGrid); os demais, SAFE.feed.
export type LineSlideProps = {
  eyebrow: string;
  title: string;
  emphasis?: string; // trecho do título em itálico caramelo
  sub?: string; // linha abaixo do título (Montserrat, caixa alta)
  body?: string;
  badges?: string[]; // nomes em assets/velpora/destaques/ (care, comfort, everyday, our-brand)
  footer?: string;
  index?: number;
  total?: number;
};

const Title: React.FC<{title: string; emphasis?: string; size: number}> = ({title, emphasis, size}) => {
  const parts = emphasis && title.includes(emphasis) ? title.split(emphasis) : null;
  return (
    <div style={{fontFamily: SERIF, fontWeight: 500, fontSize: size, lineHeight: 1.1, letterSpacing: -1, color: V.forest, whiteSpace: 'pre-line'}}>
      {parts ? <>{parts[0]}<span style={{fontStyle: 'italic', color: V.caramel}}>{emphasis}</span>{parts[1]}</> : title}
    </div>
  );
};

export const LineSlide: React.FC<LineSlideProps> = ({eyebrow, title, emphasis, sub, body, badges = [], footer, index = 1, total = 1}) => {
  const safe = index === 1 ? SAFE.feedGrid : SAFE.feed;
  const single = badges.length === 1;
  return (
    <AbsoluteFill style={{background: V.cream, padding: `${safe.top}px ${safe.x}px ${safe.bottom}px`}}>
      <div style={{position: 'absolute', left: 44, right: 44, top: FEED_SQUARE.top + 10, bottom: FEED_SQUARE.bottom + 10, border: `2px solid ${V.sand}`, borderRadius: 6}} />
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: V.forest, opacity: 0.7}}>
        <span>{eyebrow}</span>
        {total > 1 && <span style={{letterSpacing: 2}}>{String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>}
      </div>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        {single && <Img src={staticFile(`assets/velpora/destaques/${badges[0]}.png`)} style={{width: 230, height: 230, marginBottom: 44}} />}
        {!single && <div style={{width: 64, height: 3, background: V.caramel, marginBottom: 40}} />}
        <Title title={title} emphasis={emphasis} size={single ? 76 : 100} />
        {sub && <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: V.caramel}}>{sub}</div>}
        {body && <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 400, fontSize: 34, lineHeight: 1.45, color: V.forest, opacity: 0.85, maxWidth: 820}}>{body}</div>}
        {badges.length > 1 && (
          <div style={{marginTop: 54, display: 'flex', gap: 28}}>
            {badges.map((b) => <Img key={b} src={staticFile(`assets/velpora/destaques/${b}.png`)} style={{width: 160, height: 160}} />)}
          </div>
        )}
      </div>
      {footer && <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 34, letterSpacing: 1, color: V.forest, opacity: 0.8}}>{footer}</div>}
    </AbsoluteFill>
  );
};
