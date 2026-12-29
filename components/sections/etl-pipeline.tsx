// Generic data-pipeline diagram drawn by About's scroll animation. Fully drawn
// by default, so it reads the same without JS or with reduced motion.

const STAGES = ["Sources", "Transform", "Load", "API"] as const;
const NODE_WIDTH = 112;
const NODE_HEIGHT = 44;

type Layout = {
  viewBox: string;
  nodes: readonly { x: number; y: number }[];
  paths: readonly string[];
  gradient: { x1: number; y1: number; x2: number; y2: number };
};

const HORIZONTAL: Layout = {
  viewBox: "0 0 640 220",
  nodes: [
    { x: 8, y: 48 },
    { x: 180, y: 128 },
    { x: 352, y: 48 },
    { x: 520, y: 128 },
  ],
  paths: [
    "M120 70 C150 70 150 150 180 150",
    "M292 150 C322 150 322 70 352 70",
    "M464 70 C494 70 490 150 520 150",
  ],
  gradient: { x1: 0, y1: 0, x2: 640, y2: 0 },
};

const VERTICAL: Layout = {
  viewBox: "0 0 240 520",
  nodes: [
    { x: 16, y: 8 },
    { x: 112, y: 160 },
    { x: 16, y: 312 },
    { x: 112, y: 464 },
  ],
  paths: [
    "M72 52 C72 106 168 106 168 160",
    "M168 204 C168 258 72 258 72 312",
    "M72 356 C72 410 168 410 168 464",
  ],
  gradient: { x1: 0, y1: 0, x2: 0, y2: 520 },
};

function PipelineSvg({
  layout,
  variant,
  className,
}: {
  layout: Layout;
  variant: "horizontal" | "vertical";
  className: string;
}) {
  const gradientId = `etl-gradient-${variant}`;

  return (
    <svg
      data-pipeline={variant}
      viewBox={layout.viewBox}
      role="img"
      aria-label="Data pipeline: sources, transform, load, API"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" {...layout.gradient}>
          <stop offset="0" style={{ stopColor: "var(--accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--highlight)" }} />
        </linearGradient>
      </defs>

      {layout.paths.map((d) => (
        <path key={`track-${d}`} d={d} strokeWidth={1.5} className="stroke-border" />
      ))}
      {layout.paths.map((d) => (
        <path
          key={`flow-${d}`}
          data-pipeline-path
          d={d}
          stroke={`url(#${gradientId})`}
          strokeWidth={2}
          strokeLinecap="round"
        />
      ))}

      {layout.nodes.map((node, index) => (
        <g key={STAGES[index]} data-pipeline-node>
          <rect
            x={node.x}
            y={node.y}
            width={NODE_WIDTH}
            height={NODE_HEIGHT}
            rx={12}
            className="fill-surface-2 stroke-border"
          />
          <text
            x={node.x + NODE_WIDTH / 2}
            y={node.y + NODE_HEIGHT / 2}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-fg font-mono text-[11px] tracking-[0.14em] uppercase"
          >
            {STAGES[index]}
          </text>
        </g>
      ))}

      {layout.paths.map((d) => (
        <circle
          key={`dot-${d}`}
          data-pipeline-dot
          r={4}
          opacity={0}
          className="fill-highlight"
        />
      ))}
    </svg>
  );
}

export function EtlPipeline({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <PipelineSvg layout={HORIZONTAL} variant="horizontal" className="hidden h-auto w-full md:block" />
      <PipelineSvg
        layout={VERTICAL}
        variant="vertical"
        className="mx-auto h-auto w-full max-w-60 md:hidden"
      />
    </div>
  );
}
