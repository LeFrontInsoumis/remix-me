interface MicrophoneProps {
  recording: boolean;
  onToggle: () => void;
}

export default function Microphone({ recording, onToggle }: MicrophoneProps) {
  return (
    <button
      className={`mic ${recording ? 'on' : ''}`}
      onClick={onToggle}
      aria-pressed={recording}
      aria-label={recording ? 'Arrêter' : 'Démarrer'}
    >
      <span className="ring r1" />
      <span className="ring r2" />
      <svg
        viewBox="0 0 24 24"
        width="36"
        height="36"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden
      >
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </svg>
    </button>
  );
}
