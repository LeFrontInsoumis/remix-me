import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import KaraokeText from '../components/KaraokeText';
import LevelBars from '../components/LevelBars';
import Microphone from '../components/Microphone';
import { MOCK_TEXT } from '../data/mockData';
import { useAudioRecorder } from '../hooks/useAudioRecorder';

const WORDS = MOCK_TEXT.split(/\s+/).filter(Boolean);
const WORD_INTERVAL = 450; // ms entre deux mots (défilement artificiel)

export default function RecordPage() {
  const { status, error, levels, audioUrl, isRecording, start, stop, reset } =
    useAudioRecorder();
  const [index, setIndex] = useState(0);

  const busy = status === 'requesting';

  // Défilement artificiel du texte pendant l'enregistrement.
  // Quand le texte est fini, on arrête l'enregistrement.
  useEffect(() => {
    if (!isRecording) return;
    if (index >= WORDS.length) {
      stop();
      return;
    }
    const t = setTimeout(() => setIndex((i) => i + 1), WORD_INTERVAL);
    return () => clearTimeout(t);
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
    ? 'Autorisation du micro…'
    : isRecording
      ? 'Enregistrement en cours… lis le texte à voix haute'
      : status === 'stopped'
        ? 'Enregistrement terminé. Réécoute-le ci-dessous.'
        : 'Appuie sur le micro pour commencer';

  return (
    <section>
      <div className="page-head">
        <h1>Enregistrement</h1>
        <p>Lis le texte à voix haute. Le karaoké suit ta lecture.</p>
      </div>

      {error && (
        <div className="alert" role="alert">
          <strong>Micro indisponible</strong>
          <p>{error}</p>
        </div>
      )}

      <div className="progress" role="progressbar" aria-valuenow={progress}>
        <div style={{ width: `${progress}%` }} />
      </div>

      <KaraokeText words={WORDS} current={index} />

      <div className="record-controls">
        <LevelBars levels={levels} />
        <Microphone recording={isRecording} onToggle={handleToggle} />
        <p className="hint">{hint}</p>
      </div>

      {audioUrl && (
        <div className="playback">
          <p className="playback-title">Ton enregistrement</p>
          <audio controls src={audioUrl} preload="metadata" />
          <div className="playback-actions">
            <button className="btn" onClick={handleReset}>
              ↺ Recommencer
            </button>
            <Link to="/resultat" className="btn btn-primary">
              Voir le résultat (démo)
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
