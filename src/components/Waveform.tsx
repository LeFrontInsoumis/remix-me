interface WaveformProps {
  bars: number[]; // hauteurs entre 0 et 1
  progress: number; // entre 0 et 1
}

export default function Waveform({ bars, progress }: WaveformProps) {
  return (
    <div className="waveform" role="img" aria-label="Forme d'onde">
      {bars.map((h, i) => (
        <span
          key={i}
          className={`bar${i / bars.length < progress ? ' played' : ''}`}
          style={{ height: `${h * 100}%`, animationDelay: `${i * 12}ms` }}
        />
      ))}
    </div>
  );
}
