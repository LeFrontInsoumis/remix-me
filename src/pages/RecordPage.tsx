import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import KaraokeText from '../components/KaraokeText';
import LevelBars from '../components/LevelBars';
import Microphone from '../components/Microphone';
import { MOCK_TEXT } from '../data/mockData';
import { useAudioRecorder } from '../hooks/useAudioRecorder';

const WORDS = MOCK_TEXT.split(/\s+/).filter(Boolean);
const WORD_INTERVAL = 650;

export default function RecordPage() {
  const { status, error, levels, audioUrl, isRecording, start, stop, reset } = useAudioRecorder();
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const busy = status === 'requesting';

  useEffect(() => {
    if (!isRecording) return;
    if (index >= WORDS.length) {
      stop();
      return;
    }
    const timer = window.setTimeout(() => setIndex((value) => value + 1), WORD_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [isRecording, index, stop]);

  const handleToggle = () => {
    if (busy) return;
    if (isRecording) {
      stop();
      return;
    }
    setIndex(0);
    void start();
  };

  const handleReset = () => {
    reset();
    setIndex(0);
  };

  const progress = Math.round((index / WORDS.length) * 100);
  const hint = busy
    ? 'Connexion au micro…'
    : isRecording
      ? 'C’est à toi. Lis à ton rythme.'
      : status === 'stopped'
        ? 'Ton take est enregistré. Tu peux le réécouter.'
        : 'Autorise ton micro, puis lance ton premier take.';

  return (
    <section className="record-page">
      <div className="page-kicker"><span /> THE RECORDING ROOM</div>
      <div className="page-head">
        <h1>Donne de la voix<span>.</span></h1>
        <p>Pas besoin d’être chanteur·se. Juste d’être toi.</p>
      </div>

      <div className="record-layout">
        <div className="record-main">
          {error && (
            <div className="alert" role="alert">
              <strong>On n’a pas accès à ton micro</strong>
              <p>{error}</p>
            </div>
          )}

          <div className="prompt-topline">
            <span>TON TEXTE</span>
            <span>{index}/{WORDS.length} MOTS</span>
          </div>
          <div className="progress" role="progressbar" aria-label="Progression de lecture" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <div style={{ width: `${progress}%` }} />
          </div>
          <KaraokeText words={WORDS} current={index} />

          <div className="record-controls">
            <div className={`studio-status ${isRecording ? 'is-live' : ''}`} aria-live="polite">
              <span className="studio-status-dot" />
              <span>{isRecording ? 'SIGNAL EN DIRECT' : busy ? 'INITIALISATION DU MICRO' : 'STUDIO EN ATTENTE'}</span>
              <strong>{isRecording ? `${Math.round(levels.reduce((sum, level) => sum + level, 0) / Math.max(1, levels.length) * 100)}%` : 'READY'}</strong>
            </div>
            <div className={`level-shell ${isRecording ? 'is-active' : ''}`}><LevelBars levels={levels} /></div>
            <Microphone recording={isRecording} onToggle={handleToggle} />
            <p className={`record-hint ${isRecording ? 'is-live' : ''}`} aria-live="polite">{hint}</p>
            <span className="privacy-note"><span>◇</span> Ton audio reste dans cette session. Aucun envoi automatique.</span>
          </div>
        </div>

        <aside className="record-aside">
          <div className="aside-index">01 <span>—</span> CAPTURE</div>
          <h2>Un bon take commence par un vrai moment.</h2>
          <p>Installe-toi tranquillement, rapproche-toi du micro et lis naturellement. Tu peux recommencer autant de fois que tu veux.</p>
          <div className="aside-rule" />
          <div className="aside-tip"><span>✳</span><p><strong>Petit conseil</strong> : parle clairement, sans chercher à jouer un rôle. Le naturel sonne toujours juste.</p></div>
        </aside>
      </div>

      {audioUrl && (
        <div className="playback">
          <div className="playback-heading">
            <span className="playback-icon">♫</span>
            <div><p className="playback-title">Ton take est dans la boîte.</p><span>Écoute-le avant de continuer.</span></div>
          </div>
          <audio controls src={audioUrl} preload="metadata" />
          <div className="playback-actions">
            <button className="btn btn-quiet" onClick={handleReset}>↺ Refaire un take</button>
            <button className="btn btn-primary" onClick={() => navigate('/resultat', { state: { audioUrl } })}>
              Voir mon enregistrement <span>↗</span>
            </button>
          </div>
        </div>
      )}
      <Link to="/" className="back-link">← Retour à l’accueil</Link>
    </section>
  );
}
