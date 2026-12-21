export default function LevelBars({ levels }: { levels: number[] }) {
  const values = levels.length ? levels : Array(14).fill(0.15);
  const mirrored = [...values, ...values.slice().reverse()];

  return (
    <div className="level-bars" aria-hidden="true">
      {mirrored.map((level, index) => (
        <span
          key={index}
          className={level > 0.3 ? 'is-speaking' : ''}
          style={{ transform: `scaleY(${Math.max(0.08, level)})` }}
        />
      ))}
    </div>
  );
}
