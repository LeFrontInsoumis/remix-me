import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Waveform from '../components/Waveform';
import { MOCK_SONG } from '../data/mockData';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function ResultPage() {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  // Forme d'onde fictive, générée une seule fois
  const bars = useMemo(
    () =>
      Array.from({ length: 72 }, (_, i) =>
        Math.min(1, 0.25 + Math.abs(Math.sin(i * 0.4)) * 0.45 + Math.random() * 0.3)
      ),
    []
  );

  // Avance le temps quand la lecture est active
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setElapsed((e) => {
        if (e + 1 >= MOCK_SONG.duration) {
          setPlaying(false);
          return 0;
        }
        return e + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <section className="result">
      <div className="page-head">
        <h1>Ta chanson est prête</h1>
        <p>Version fictive, générée sans backend.</p>
      </div>

      <article className="player">
        <div className={`cover ${playing ? 'spinning' : ''}`} aria-hidden />

        <div className="song-title">
          <h2>{MOCK_SONG.title}</h2>
          <p>{MOCK_SONG.artist}</p>
        </div>

        <Waveform bars={bars} progress={elapsed / MOCK_SONG.duration} />

        <div className="time">
          <span>{fmt(elapsed)}</span>
          <span>{fmt(MOCK_SONG.duration)}</span>
        </div>

        <div className="player-controls">
          <button
            className="btn play"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause' : 'Lecture'}
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <button
            className="btn"
            onClick={() => setToast('Téléchargement simulé (pas encore de backend)')}
          >
            ⤓ Télécharger
          </button>
        </div>
      </article>

      <Link to="/enregistrer" className="back">
        ← Recommencer un enregistrement
      </Link>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </section>
  );
}
