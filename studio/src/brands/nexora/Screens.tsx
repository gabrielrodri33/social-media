import React from 'react';
import {C, DISPLAY, FONT} from './brand';
import {WhatsAppIcon} from './ui';

// Telas genéricas de celular (sem logo nem interface de terceiro) para criativos de tráfego / landing page.
// Tudo em unidades relativas a `u` (1 = escala do reel; o feed usa u menor).

export const Phone: React.FC<{w: number; h: number; u?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({w, h, u = 1, style, children}) => (
  <div style={{width: w, height: h, borderRadius: 64 * u, background: '#040b18', padding: 18 * u, border: `${3 * u}px solid ${C.sky}55`,
    boxShadow: `0 ${40 * u}px ${110 * u}px rgba(0,0,0,.6), 0 0 ${110 * u}px ${C.cyan}22`, ...style}}>
    <div style={{height: '100%', borderRadius: 48 * u, background: '#0b1f3a', overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column'}}>{children}</div>
  </div>
);

export const SearchScreen: React.FC<{u?: number; query: string; caret?: boolean}> = ({u = 1, query, caret}) => (
  <div style={{padding: 30 * u, display: 'flex', flexDirection: 'column', gap: 26 * u}}>
    <div style={{height: 96 * u, borderRadius: 48 * u, background: C.ice, display: 'flex', alignItems: 'center', gap: 18 * u, padding: `0 ${28 * u}px`}}>
      <svg width={38 * u} height={38 * u} viewBox="0 0 24 24" fill="none" stroke={C.navy} strokeWidth={2.4} strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
      <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 32 * u, color: C.navy, whiteSpace: 'nowrap', overflow: 'hidden'}}>{query}{caret ? '|' : ''}</div>
    </div>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{height: 26 * u, width: `${70 - i * 12}%`, borderRadius: 13 * u, background: '#ffffff12'}} />)}
  </div>
);

export const ResultsScreen: React.FC<{u?: number; query: string; tap?: number}> = ({u = 1, query, tap = 0}) => (
  <div style={{padding: 30 * u, display: 'flex', flexDirection: 'column', gap: 22 * u}}>
    <div style={{height: 80 * u, borderRadius: 40 * u, background: '#ffffff14', display: 'flex', alignItems: 'center', padding: `0 ${26 * u}px`,
      fontFamily: FONT, fontSize: 27 * u, color: C.ice}}>{query}</div>
    <div style={{position: 'relative', padding: 26 * u, borderRadius: 26 * u, background: tap > 0 ? `${C.cyan}2a` : '#ffffff10', border: `${2 * u}px solid ${C.cyan}88`}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 21 * u, color: C.sky, letterSpacing: 1}}>Patrocinado · suaclinica.com.br</div>
      <div style={{marginTop: 8 * u, fontFamily: DISPLAY, fontWeight: 700, fontSize: 33 * u, color: '#fff'}}>Sua Clínica Odontológica</div>
      <div style={{marginTop: 8 * u, fontFamily: FONT, fontSize: 24 * u, lineHeight: 1.35, color: C.ice}}>Lentes de resina e estética dental. Agende sua avaliação pelo WhatsApp.</div>
      {tap > 0 && <div style={{position: 'absolute', left: '50%', top: '55%', width: 90 * u, height: 90 * u, marginLeft: -45 * u, marginTop: -45 * u, borderRadius: '50%',
        border: `${4 * u}px solid #fff`, opacity: 1 - tap, transform: `scale(${0.5 + tap * 1.5})`}} />}
    </div>
    {[0, 1].map((i) => (
      <div key={i} style={{padding: 24 * u, borderRadius: 24 * u, background: '#ffffff0a'}}>
        <div style={{height: 22 * u, width: '55%', borderRadius: 11 * u, background: '#ffffff26'}} />
        <div style={{marginTop: 14 * u, height: 18 * u, width: '85%', borderRadius: 9 * u, background: '#ffffff14'}} />
      </div>
    ))}
  </div>
);

// Página "errada": lenta, menu cheio, banner genérico, pop-up por cima.
export const MessyScreen: React.FC<{u?: number; load?: number; popup?: boolean}> = ({u = 1, load = 1, popup = true}) => (
  <div style={{flex: 1, display: 'flex', flexDirection: 'column', background: '#d9dde4', position: 'relative'}}>
    <div style={{height: 8 * u, background: '#ffffff55'}}><div style={{height: '100%', width: `${load * 100}%`, background: '#ff6f61'}} /></div>
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 10 * u, padding: 18 * u, background: '#8a94a6'}}>
      {['Início', 'Sobre', 'Equipe', 'Blog', 'Galeria', 'Convênios', 'Notícias', 'Contato'].map((t) => (
        <div key={t} style={{fontFamily: FONT, fontSize: 18 * u, color: '#fff', padding: `${4 * u}px ${10 * u}px`, background: '#ffffff22', borderRadius: 6 * u}}>{t}</div>
      ))}
    </div>
    <div style={{margin: 18 * u, height: 220 * u, borderRadius: 14 * u, background: '#b4bcc9', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: DISPLAY, fontWeight: 700, fontSize: 40 * u, color: '#ffffffcc'}}>BEM-VINDO!</div>
    {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{margin: `${6 * u}px ${18 * u}px`, height: 16 * u, width: `${90 - (i % 3) * 18}%`, borderRadius: 8 * u, background: '#aab2bf'}} />)}
    {popup && (
      <div style={{position: 'absolute', left: 24 * u, right: 24 * u, bottom: 40 * u, padding: 22 * u, borderRadius: 16 * u, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.3)'}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 22 * u, color: '#333'}}>Aceite os cookies para continuar</div>
        <div style={{marginTop: 12 * u, display: 'flex', gap: 12 * u}}>
          <div style={{flex: 1, height: 44 * u, borderRadius: 8 * u, background: '#ccc'}} /><div style={{flex: 1, height: 44 * u, borderRadius: 8 * u, background: '#999'}} />
        </div>
      </div>
    )}
  </div>
);

// Landing page "certa": título do tratamento, 3 pontos e botão de WhatsApp.
export const LandingScreen: React.FC<{u?: number; pulse?: number; tap?: number}> = ({u = 1, pulse = 0, tap = 0}) => (
  <div style={{flex: 1, display: 'flex', flexDirection: 'column', padding: 34 * u, gap: 22 * u, background: 'linear-gradient(180deg, #0e2747, #0b1f3a)'}}>
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 22 * u, color: C.sky, letterSpacing: 2}}>SUA CLÍNICA</div>
    <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 46 * u, lineHeight: 1.1, color: '#fff'}}>Lentes de resina <span style={{color: C.cyan}}>perto de você</span></div>
    {['Avaliação com dentista', 'Atendimento no seu bairro', 'Resposta rápida no WhatsApp'].map((t) => (
      <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14 * u, fontFamily: FONT, fontSize: 27 * u, color: C.ice}}>
        <div style={{width: 30 * u, height: 30 * u, borderRadius: '50%', background: `${C.cyan}33`, color: C.cyan, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20 * u}}>✓</div>{t}
      </div>
    ))}
    <div style={{flex: 1}} />
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 * u, height: 100 * u, borderRadius: 50 * u,
      background: '#1fae5b', color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 31 * u, transform: `scale(${1 + 0.04 * pulse})`,
      boxShadow: `0 0 ${30 + 30 * pulse}px #1fae5b88`}}>
      <WhatsAppIcon size={38 * u} color="#fff" />Agendar pelo WhatsApp
      {tap > 0 && <div style={{position: 'absolute', width: 90 * u, height: 90 * u, borderRadius: '50%', border: `${4 * u}px solid #fff`, opacity: 1 - tap, transform: `scale(${0.5 + tap * 1.6})`}} />}
    </div>
  </div>
);

export const ChatOpenScreen: React.FC<{u?: number; k?: number}> = ({u = 1, k = 1}) => (
  <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16 * u, padding: `${30 * u}px ${26 * u}px ${22 * u}px`, borderBottom: `1px solid ${C.sky}33`, background: '#0e2747'}}>
      <div style={{width: 56 * u, height: 56 * u, borderRadius: '50%', background: `${C.sky}55`}} />
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32 * u, color: C.ice}}>Recepção</div>
    </div>
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 24 * u}}>
      <div style={{alignSelf: 'flex-end', maxWidth: '84%', padding: `${16 * u}px ${22 * u}px`, borderRadius: `${26 * u}px ${26 * u}px ${8 * u}px ${26 * u}px`,
        background: C.cyan, color: C.navy, fontFamily: FONT, fontWeight: 600, fontSize: 31 * u, lineHeight: 1.3, opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
        Oi! Vi o anúncio e quero agendar uma avaliação.
      </div>
    </div>
  </div>
);
