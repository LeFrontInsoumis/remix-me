import { Link } from 'react-router-dom';

const FEATURES = [
  { id: '01', title: 'Lis', text: 'Lis le texte à voix haute, à ton rythme.' },
  { id: '02', title: 'Suis', text: 'Le karaoké illumine chaque mot au fil de ta voix.' },
  { id: '03', title: 'Écoute', text: 'Découvre ta chanson, puis télécharge-la.' },
];

export default function HomePage() {
  return (
    <section>
      <div className="hero">
        <p className="eyebrow">✦ Ta voix, transformée en chanson ✦</p>
        <h1>
          remix <span>me</span>
        </h1>
        <p className="lead">
          Lis un texte avec ta voix. On le transforme en chanson, note par note.
        </p>
        <Link to="/enregistrer" className="btn btn-primary big">
          remix moi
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
