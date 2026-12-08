import React from 'react';
import {Composition, Folder} from 'remotion';
import {FORMATS, FPS} from './shared/formats';
import {QuoteCard} from './brands/velpora/QuoteCard';
import {LineSlide} from './brands/velpora/LineSlide';
import {PollStory} from './brands/velpora/PollStory';
import {StatementCard} from './brands/nexora/StatementCard';
import {Reel, calculateReelMetadata} from './brands/nexora/Reel';
import {Slide} from './brands/nexora/Slide';
import {Story} from './brands/nexora/Story';
import {PhotoCard} from './brands/nexora/PhotoCard';
import {Promo, PROMO_FRAMES} from './brands/nexora/Promo';
import {Spot, calculateSpotMetadata} from './brands/nexora/Spot';
import {Seal3D} from './brands/nexora/Seal3D';
import {VelporaSlide, VelporaStory} from './brands/velpora/Slide';
import {ProductReel, calculateProductReelMetadata} from './brands/velpora/ProductReel';
import {Montage, calculateMontageMetadata} from './brands/lelayer3d/Montage';
import {PhotoSlide} from './brands/lelayer3d/PhotoSlide';
import {ChatCard} from './brands/nexora/ChatCard';
import {FunnelReel, FUNNEL_REEL_FRAMES} from './brands/nexora/FunnelReel';
import {CompareCard} from './brands/nexora/CompareCard';
import {SwapCard} from './brands/nexora/SwapCard';
import {ChatReel, CHAT_REEL_FRAMES} from './brands/nexora/ChatReel';
import {Strike3D, calculateStrikeMetadata} from './brands/nexora/Strike3D';

// ATENÇÃO: o Remotion mistura defaultProps com as props do post. Não coloque em defaultProps campos
// opcionais (eyebrow, body, sub...), senão eles vazam para todo post que não os define.
// Convenção de ID: <Marca>-<Template> (ex.: Velpora-QuoteCard). Só letras, números e hífen.
// As props de cada post ficam em brands/<marca>/posts/<dia>/props.json (feed) e story.props.json (story)
// e são passadas no render com --props (scripts/render-post.sh faz isso).
export const Root: React.FC = () => (
  <>
    <Folder name="Velpora">
      <Composition id="Velpora-Slide" component={VelporaSlide} durationInFrames={1} fps={FPS} {...FORMATS.feed}
        defaultProps={{kind: 'line' as const, index: 1, total: 1, title: 'Title'}} />
      <Composition id="Velpora-Story" component={VelporaStory} durationInFrames={1} fps={FPS} {...FORMATS.story}
        defaultProps={{title: 'Title'}} />
      <Composition
        id="Velpora-QuoteCard"
        component={QuoteCard}
        durationInFrames={60}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{
          eyebrow: 'OUR BRAND',
          quote: 'Because every pet deserves a little extra care.',
          emphasis: 'a little extra care.',
          footer: 'Care Beyond Expectations.',
        }}
      />
      <Composition id="Velpora-LineSlide" component={LineSlide} durationInFrames={1} fps={FPS} {...FORMATS.feed}
        defaultProps={{eyebrow: 'VELPORA CARE', title: 'Cleaning & Hygiene'}} />
      <Composition id="Velpora-PollStory" component={PollStory} durationInFrames={1} fps={FPS} {...FORMATS.story}
        defaultProps={{eyebrow: 'QUICK QUESTION', question: 'Which line are you most excited about?'}} />
      <Composition id="Velpora-ProductReel" component={ProductReel} durationInFrames={90} fps={FPS} {...FORMATS.story}
        calculateMetadata={calculateProductReelMetadata}
        defaultProps={{scenes: [{title: 'Something new\nis coming.', emphasis: 'new', seconds: 3}]}} />
    </Folder>
    <Folder name="Nexora">
      <Composition
        id="Nexora-StatementCard"
        component={StatementCard}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{
          eyebrow: 'SEM PROMESSA MILAGROSA',
          title: 'Vocês garantem número de pacientes? Não.',
          highlight: 'Não.',
          body: 'E desconfie de quem garante. Nosso trabalho é colocar sua clínica na frente de quem procura o tratamento.',
        }}
      />
      <Composition
        id="Nexora-Reel"
        component={Reel}
        durationInFrames={300}
        fps={FPS}
        {...FORMATS.story}
        calculateMetadata={calculateReelMetadata}
        defaultProps={{
          scenes: [
            {text: 'Cadeira parada não paga aluguel.', highlight: 'parada'},
            {text: 'Peça seu diagnóstico gratuito.', highlight: 'diagnóstico gratuito.', button: 'Link na bio'},
          ],
        }}
      />
      <Composition
        id="Nexora-Slide"
        component={Slide}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{kind: 'cover' as const, index: 1, total: 6, title: 'Por que sua clínica não aparece no Maps?', highlight: 'não aparece'}}
      />
      <Composition
        id="Nexora-Story"
        component={Story}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.story}
        defaultProps={{title: 'Sua agenda tem buraco no meio da semana?', highlight: 'buraco', sticker: 'poll' as const}}
      />
      <Composition
        id="Nexora-Promo"
        component={Promo}
        durationInFrames={PROMO_FRAMES}
        fps={FPS}
        {...FORMATS.story}
        defaultProps={{seal: ['BLACK FRIDAY', '80% OFF'] as [string, string], priceFrom: 'R$ 2.500', priceTo: 'R$ 500',
          offer: 'CONFIGURAÇÃO DO TRÁFEGO PAGO + CALENDÁRIO EDITORIAL', delivery: 'ENTREGA EM 1 DIA ÚTIL', cta: 'FALE COM A NEXORA'}}
      />
      <Composition
        id="Nexora-Spot"
        component={Spot}
        durationInFrames={450}
        fps={FPS}
        {...FORMATS.story}
        calculateMetadata={calculateSpotMetadata}
        defaultProps={{scenes: [{kind: 'final' as const, lines: ['BLACK FRIDAY NEXORA'], cta: 'CHAME AGORA'}]}}
      />
      <Composition
        id="Nexora-Seal3D"
        component={Seal3D}
        durationInFrames={150}
        fps={FPS}
        {...FORMATS.story}
        defaultProps={{top: 'BLACK FRIDAY', bottom: '80% OFF'}}
      />
      <Composition
        id="Nexora-Strike3D"
        component={Strike3D}
        durationInFrames={360}
        fps={FPS}
        {...FORMATS.story}
        calculateMetadata={calculateStrikeMetadata}
        defaultProps={{title: ['ATENÇÃO,', 'CLÍNICAS ODONTOLÓGICAS'] as [string, string], priceFrom: 'R$ 2.500', priceTo: 'R$ 500', off: '80% OFF',
          services: ['CONFIGURAÇÃO DO TRÁFEGO PAGO', 'CALENDÁRIO EDITORIAL PARA INSTAGRAM'] as [string, string], delivery: 'ENTREGA EM 1 DIA ÚTIL', cta: 'FALE AGORA!'}}
      />
      <Composition
        id="Nexora-ChatCard"
        component={ChatCard}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{title: 'O paciente chamou às 9h.', contact: 'Paciente', messages: [{from: 'in' as const, text: 'Oi!', time: '09:12'}]}}
      />
      <Composition
        id="Nexora-ChatReel"
        component={ChatReel}
        durationInFrames={CHAT_REEL_FRAMES}
        fps={FPS}
        {...FORMATS.story}
        defaultProps={{hook: 'O paciente chamou às 9h.', after: 'A clínica respondeu às 15h.', contact: 'Paciente', skipLabel: '6 HORAS DEPOIS',
          finalTitle: 'Quem responde rápido, agenda.', cta: 'Fale com a Nexora · link na bio',
          messages: [{from: 'in' as const, text: 'Oi!', time: '09:12'}, {from: 'out' as const, text: 'Olá!', time: '15:47'}, {from: 'in' as const, text: 'Ok', time: '15:52'}] as [
            {from: 'in'; text: string; time: string}, {from: 'out'; text: string; time: string}, {from: 'in'; text: string; time: string}]}}
      />
      <Composition
        id="Nexora-FunnelReel"
        component={FunnelReel}
        durationInFrames={FUNNEL_REEL_FRAMES}
        fps={FPS}
        {...FORMATS.story}
        defaultProps={{query: 'dentista perto de mim', heads: ['a', 'b', 'c', 'd'] as [string, string, string, string], bounce: 'Voltou', finalTitle: 'Final', cta: 'CTA'}}
      />
      <Composition
        id="Nexora-CompareCard"
        component={CompareCard}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{title: 'Título', badLabel: 'Ruim', goodLabel: 'Bom'}}
      />
      <Composition
        id="Nexora-SwapCard"
        component={SwapCard}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{title: 'Título', rows: [{bad: 'Ruim', good: 'Bom'}]}}
      />
      <Composition
        id="Nexora-PhotoCard"
        component={PhotoCard}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{photo: 'assets/nexora/unsplash/cadeira-vazia.jpg', title: 'Cadeira parada não paga aluguel.', highlight: 'parada'}}
      />
    </Folder>
    <Folder name="lelayer3d">
      <Composition
        id="Lelayer-PhotoSlide"
        component={PhotoSlide}
        durationInFrames={1}
        fps={FPS}
        {...FORMATS.feed}
        defaultProps={{kind: 'item' as const, index: 1, total: 1, title: 'Peça'}}
      />
      <Composition
        id="Lelayer-Montage"
        component={Montage}
        durationInFrames={300}
        fps={FPS}
        {...FORMATS.story}
        calculateMetadata={calculateMontageMetadata}
        defaultProps={{clips: [{src: 'assets/lelayer3d/2026-11-26-natal/videos/video-04.mp4', from: 0, dur: 2}], endTitle: 'Fim', endLines: [], cta: 'DM', handle: '@le.layer3d'}}
      />
    </Folder>
  </>
);
