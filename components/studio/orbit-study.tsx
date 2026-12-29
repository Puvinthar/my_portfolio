"use client";

import { useState } from "react";
import type { getStudio } from "@/lib/content/load";

type OrbitCopy = ReturnType<typeof getStudio>["projects"]["orbit"];

function Spacecraft({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke="var(--milk)" strokeWidth="1.5">
      <path d="M-23 0H23M0 -7V-14" />
      <path d="M-25 -5h15v10h-15zM10 -5h15v10h-15z" fill="var(--ink)" />
      <path d="M-20 -5v10m5 -10v10M15 -5v10m5 -10v10" strokeWidth=".8" />
      <rect x="-6" y="-7" width="12" height="14" rx="2" fill="var(--milk)" />
    </g>
  );
}

export function OrbitStudy({ copy }: { copy: OrbitCopy }) {
  const [time, setTime] = useState(0);
  const phase = time < 0 ? copy.approaching : time > 0 ? copy.departing : copy.closest;
  // Quadratic paths share a time axis. The markers are illustrative, not orbital data.
  const t = time / 100;
  const x = 320 + 262 * t;
  const y = 87 + 96 * t * t;
  const otherY = 125 + 108 * t * t;
  const angle = Math.atan2(192 * t, 262) * 180 / Math.PI;

  return (
    <div className="orbit-study">
      <div className="label">{copy.caption}</div>
      <svg viewBox="0 0 640 338" role="img" aria-label={copy.description}>
        <defs>
          <radialGradient id="limb" cx=".5" cy=".5" r=".5">
            <stop offset=".84" stopColor="var(--ink)" />
            <stop offset=".95" stopColor="var(--sand)" stopOpacity=".19" />
            <stop offset=".995" stopColor="var(--gold)" stopOpacity=".68" />
            <stop offset="1" stopColor="var(--milk)" />
          </radialGradient>
          <pattern id="stars" width="197" height="113" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
            <path d="M9 22h1M73 98h1M160 19h1M176 83h1M107 49h1M52 41h1M41 9h1M144 73h1"
              stroke="var(--paper)" strokeOpacity=".6" strokeLinecap="round" />
            <circle cx="96" cy="21" r="1.5" fill="var(--sand)" />
          </pattern>
          <clipPath id="earth"><circle cx="320" cy="977" r="753" /></clipPath>
        </defs>
        <rect width="640" height="338" fill="url(#stars)" />
        <g fill="none" stroke="var(--sand)">
          <circle cx="320" cy="977" r="765" opacity=".32" />
          <circle cx="320" cy="977" r="787" opacity=".22" strokeDasharray="1 7" />
          <circle cx="320" cy="977" r="753" fill="url(#limb)" />
          <g clipPath="url(#earth)" opacity=".42">
            {[2, 9, 21, 39, 64, 96, 135].map(offset => (
              <path key={offset} d={`M-32 ${315 + offset} Q320 ${133 + offset} 672 ${315 + offset}`} />
            ))}
            {Array.from({ length: 23 }, (_, i) => (
              <path key={i} d={`M${320 + (i-11)*28} 214 q${(i-11)*16} 54 ${(i-11)*21} 136`} />
            ))}
          </g>
          <path d="M320 22V195" strokeDasharray="2 7" opacity=".6" />
          <path d="M58 183 Q320 -9 582 183" stroke="var(--milk)" strokeWidth="1.6" />
          <path d="M58 233 Q320 17 582 233" strokeWidth="1.8" strokeDasharray="7 6" />
          <path d={`M${x} ${y} L${640-x} ${otherY}`} stroke="var(--gold)" strokeWidth="2" strokeDasharray="3 4" />
          <circle cx={640-x} cy={otherY} r="14" opacity=".48" />
          <circle cx={640-x} cy={otherY} r="6" fill="var(--gold)" />
        </g>
        <Spacecraft x={x} y={y} angle={angle} />
      </svg>
      <div className="pass-controls">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="pass">{copy.control}</label>
          <output htmlFor="pass">{phase}</output>
        </div>
        <input id="pass" type="range" min={-100} max={100} step={5} value={time}
          aria-valuetext={phase + ", " + (time + 100) / 2 + "%"}
          onChange={event => setTime(event.currentTarget.valueAsNumber)} />
      </div>
    </div>
  );
}
