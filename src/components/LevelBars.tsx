export default function LevelBars({ levels }: { levels: number[] }) {
  const values = levels.length ? levels : Array(14).fill(0.15);

  return (
    <div className="level-bars" aria-hidden>
      {values.map((level, index) => (
        <span key={index} style={{ transform: `scaleY(${Math.max(0.08, level)})` }} />
      ))}
    </div>
  );
}
