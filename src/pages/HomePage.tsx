import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';

const FEATURES = [
  { id: '01 / CAPTURE', title: 'Pose ta voix', text: 'Lis quelques lignes et enregistre ta voix directement depuis ton navigateur.', mark: '◉' },
  { id: '02 / FEEL', title: 'Garde le rythme', text: 'Un affichage façon karaoké t’accompagne pendant ta lecture.', mark: '〰' },
  { id: '03 / REPLAY', title: 'Réécoute le take', text: 'Retrouve ton enregistrement et prépare la suite de ton remix.', mark: '↗' },
];

const BARS = [14, 28, 19, 42, 58, 35, 72, 48, 25, 64, 82, 43, 30, 55, 74, 38, 18, 46, 68, 34, 52, 23, 60, 39, 16];

export default function HomePage() {
  return (
    <section className="home-experience">
      <div className="hero">
        <div className="hero-art" aria-hidden="true">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="sound-core">
            <span className="core-dot" />
            <div className="hero-eq">
              {BARS.map((height, i) => <i key={i} style={{ '--h': `${height}%`, '--i': i } as CSSProperties} />)}
            </div>
          </div>
          <span className="art-label label-left">VOICE INPUT <b>● LIVE</b></span>
          <span className="art-label label-right">MAKE SOME NOISE <b>✳</b></span>
        </div>
        <p className="eyebrow"><span className="eyebrow-pulse" /> LE STUDIO VOCAL NOUVELLE GÉNÉRATION</p>
        <h1>remix<span>me.</span></h1>
        <p className="lead">
          Une voix. Quelques mots. Un nouveau mood.
          Enregistre ton texte et donne le premier son à ton prochain remix.
        </p>
        <Link to="/enregistrer" className="btn btn-primary big hero-cta">
          Commencer mon remix <span className="cta-arrow" aria-hidden="true">↗</span>
        </Link>
        <div className="hero-footnote"><span>✦</span> TON MICRO. TON MOMENT. TON UNIVERS.</div>
      </div>

      <div className="ticker" aria-label="Voice in, vibes out">
        <div className="ticker-track">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i}>VOICE IN <b>✳</b> VIBES OUT <b>✳</b> MAKE IT YOURS <b>✳</b> SOUND ON <b>✳</b></span>
          ))}
        </div>
      </div>

      <div className="how-intro">
        <span>LE PROCESS</span>
        <p>Trois étapes. <em>Ton univers.</em></p>
      </div>
      <div className="features">
        {FEATURES.map((f) => (
          <article key={f.id} className="feature">
            <div className="feature-top"><small>{f.id}</small><span className="feature-mark">{f.mark}</span></div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <span className="feature-line" />
          </article>
        ))}
      </div>
      <div className="closing-line"><span /> PRÊT·E À FAIRE DU BRUIT ? <span /></div>
    </section>
  );
}
