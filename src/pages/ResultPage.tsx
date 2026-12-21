import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

interface ResultState {
  audioUrl?: string;
}

export default function ResultPage() {
  const location = useLocation();
  const audioUrl = (location.state as ResultState | null)?.audioUrl;

  return (
    <section className="result-page">
      <div className="page-kicker"><span /> YOUR FIRST TAKE</div>
      <div className="page-head">
        <h1>Le son, c’est toi<span>.</span></h1>
        <p>Ton enregistrement est prêt à être réécouté.</p>
      </div>

      {audioUrl ? (
        <article className="result-card">
          <div className="result-art" aria-hidden="true">
            <div className="result-art-ring ring-a" />
            <div className="result-art-ring ring-b" />
            <div className="result-art-center">r<span>.</span></div>
            <span className="result-art-caption">VOICE NOTE · 001</span>
          </div>
          <div className="result-meta">
            <span className="result-label">TON ENREGISTREMENT</span>
            <h2>Premier take</h2>
            <p>Une prise. Une voix. Le début de quelque chose.</p>
          </div>
          <audio className="result-audio" controls src={audioUrl} />
          <div className="result-actions">
            <a className="btn btn-primary" href={audioUrl} download="remix-me-mon-take.webm">Télécharger mon audio <span>↓</span></a>
            <Link to="/enregistrer" className="btn btn-quiet">Enregistrer à nouveau ↗</Link>
          </div>
          <p className="result-disclaimer">Pour le moment, remix me enregistre et restitue ta voix. La transformation automatique en chanson arrivera dans une prochaine version.</p>
        </article>
      ) : (
        <div className="empty-result">
          <div className="empty-mark">♫</div>
          <h2>Ton prochain son commence ici.</h2>
          <p>Il n’y a pas encore d’enregistrement à écouter. Passe par le studio pour créer ton premier take.</p>
          <Link to="/enregistrer" className="btn btn-primary">Ouvrir le studio <span>↗</span></Link>
        </div>
      )}
      <Link to="/" className="back-link">← Retour à l’accueil</Link>
    </section>
  );
}
