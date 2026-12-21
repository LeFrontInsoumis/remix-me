import { useMemo, type CSSProperties } from 'react';

interface SparklesProps {
  hue: number;
}

export default function Sparkles({ hue }: SparklesProps) {
  const sparks = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        dx: `${Math.random() * 120 - 60}px`,
        dy: `${Math.random() * 120 - 60}px`,
        hue: (hue + Math.random() * 90) % 360,
      })),
    [hue]
  );

  return (
    <div className="sparkles" aria-hidden>
      {sparks.map((s) => (
        <span
          key={s.id}
          className="spark"
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              '--dx': s.dx,
              '--dy': s.dy,
              '--hue': s.hue,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
