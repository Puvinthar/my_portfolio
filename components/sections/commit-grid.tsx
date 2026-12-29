// Deterministic pseudo-random generator, so the server and client render the
// same grid.
function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A fixed illustrative pattern, captioned as such: not real commit data.
const random = mulberry32(2026);
const CELLS = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  level: Math.floor(random() * 5),
}));

const LEVEL_CLASS = [
  "bg-surface",
  "bg-accent/20",
  "bg-accent/40",
  "bg-accent/65",
  "bg-highlight/80",
] as const;

export function CommitGrid({ caption, className = "" }: { caption: string; className?: string }) {
  return (
    <figure className={className}>
      <div aria-hidden="true" className="grid max-w-80 grid-cols-10 gap-2">
        {CELLS.map((cell) => (
          <span
            key={cell.id}
            data-commit-cell
            className={`aspect-square rounded-sm border border-border ${LEVEL_CLASS[cell.level]}`}
          />
        ))}
      </div>
      <figcaption className="label-mono mt-4">{caption}</figcaption>
    </figure>
  );
}
