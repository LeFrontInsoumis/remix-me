import { useMemo, type CSSProperties } from 'react';
import Sparkles from './Sparkles';

interface KaraokeTextProps {
  words: string[];
  current: number;
}

export default function KaraokeText({ words, current }: KaraokeTextProps) {
  // Un style aléatoire par mot, généré une seule fois
  const styles = useMemo(
    () =>
      words.map(() => ({
        hue: Math.floor(Math.random() * 360),
        tilt: (Math.random() * 6 - 3).toFixed(2),
        delay: (Math.random() * 2).toFixed(2),
      })),
    [words]
  );

  return (
    <div className="karaoke-wrap">
      <p className="karaoke">
        {words.map((word, i) => {
          const state = i < current ? 'past' : i === current ? 'current' : 'future';
          const s = styles[i];
          return (
            <span
              key={i}
              className={`word ${state}`}
              style={
                {
                  '--hue': s.hue,
                  '--tilt': `${s.tilt}deg`,
                  '--delay': `${s.delay}s`,
                } as CSSProperties
              }
            >
              {word}
            </span>
          );
        })}
      </p>
      {/* key={current} : les étincelles sont rejouées à chaque mot */}
      <Sparkles key={current} hue={styles[current]?.hue ?? 0} />
    </div>
  );
}
