import { useEffect, useState } from 'react';

const COUNT = 14;
const IDLE = 0.15;

// Animation de niveau sonore factice
export default function LevelBars({ active }: { active: boolean }) {
  const [levels, setLevels] = useState<number[]>(Array(COUNT).fill(IDLE));

  useEffect(() => {
    if (!active) {
      setLevels(Array(COUNT).fill(IDLE));
      return;
    }
    const id = setInterval(() => {
      setLevels(Array.from({ length: COUNT }, () => IDLE + Math.random() * (1 - IDLE)));
    }, 110);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="level-bars" aria-hidden>
      {levels.map((l, i) => (
        <span key={i} style={{ transform: `scaleY(${l})` }} />
      ))}
    </div>
  );
}
