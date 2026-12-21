import { Link } from 'react-router-dom';

const FEATURES = [
  { id: '01 / CAPTURE', title: 'Pose ta voix', text: 'Lis quelques lignes et enregistre ta voix directement depuis ton navigateur.' },
  { id: '02 / FEEL', title: 'Garde le rythme', text: 'Un affichage façon karaoké t’accompagne pendant ta lecture.' },
  { id: '03 / REPLAY', title: 'Réécoute le take', text: 'Retrouve ton enregistrement et prépare la suite de ton remix.' },
];

export default function HomePage() {
  return (
    <section>
      <div className="hero">
        <p className="eyebrow">✳ Le studio vocal nouvelle génération</p>
        <h1>remix<span>me.</span></h1>
        <p className="lead">
          Une voix. Quelques mots. Un nouveau mood.
          Enregistre ton texte et donne le premier son à ton prochain remix.
        </p>
        <Link to="/enregistrer" className="btn btn-primary big">
          Commencer mon remix <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="features">
        {FEATURES.map((f) => (
          <article key={f.id} className="feature">
            <small>{f.id}</small>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
