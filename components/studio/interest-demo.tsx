"use client";

import { useState } from "react";
import type { Interest } from "@/lib/content/schemas";

function Meters({ active }: { active: boolean }) {
  return (
    <>
      {[4, 3, 5].map((reading, i) => {
        const waiting = i === 1 && !active;
        return (
          <g key={reading} transform={`translate(${96 + i*144} 109)`}>
            <circle r="62" fill="var(--ink)" strokeOpacity=".55" />
            <circle r="56" opacity=".25" />
            {Array.from({ length: 25 }, (_, step) => (
              <path key={step} d={step % 4 ? "M0 -44V-48" : "M0 -38V-48"}
                transform={`rotate(${step*10-120})`} opacity={step % 4 ? .45 : 1} />
            ))}
            <g className="needle" style={{ transform: `rotate(${waiting ? -120 : reading*40-120}deg)` }}>
              <path d="M-3 2 0 -41 3 2Z" fill="var(--gold)" stroke="none" />
            </g>
            <circle r="5" fill="var(--milk)" />
            <text y="32">{waiting ? "—" : reading + " kWh"}</text>
            <path d="M0 62v18" />
            <circle cy="80" r="3" fill={waiting ? "var(--ink)" : "var(--sand)"} />
          </g>
        );
      })}
      <path d="M96 189H384" strokeDasharray="2 5" />
    </>
  );
}

function Coverage() {
  return (
    <>
      {[0, 1].map(row => (
        <g key={row} transform={`translate(0 ${row ? 148 : 68})`}>
          <text x="84" y="6">{row ? "9 kWh" : "12 kWh"}</text>
          <path d="M138 0H353" strokeDasharray="3 6" />
          {[0, 1, 2].map(i => (
            <g key={i} transform={`translate(${178 + 68*i} 0)`}>
              <circle r="20" fill="var(--ink)" />
              <g className="coverage-result">
                {row && i === 1 ? (
                  <path d="M-7 0H7" stroke="var(--gold)" strokeWidth="3" />
                ) : (
                  <path d="m-8 0 6 6 10-12" strokeWidth="2.5" />
                )}
              </g>
            </g>
          ))}
        </g>
      ))}
      <rect className="coverage-scan" x="150" y="32" width="56" height="152" rx="27"
        fill="var(--gold)" fillOpacity=".1" strokeWidth="2" />
      <path d="M354 68h8q12 0 12 12v56q0 12-12 12h-8M374 108h18" />
      <circle cx="413" cy="108" r="21" />
      <text x="413" y="114" className="coverage-pending">?</text>
      <path className="coverage-result" d="M409 101v14m8-14v14" strokeWidth="3" />
    </>
  );
}

function PermissionGate() {
  return (
    <>
      <path d="M48 108H430" strokeDasharray="3 7" />
      <g className="mail">
        <rect x="55" y="82" width="78" height="52" rx="6" fill="var(--ink)" strokeWidth="2" />
        <path d="m57 85 37 27 37-27m-74 46 27-26m47 26-27-26" strokeWidth="2" />
      </g>
      <path d="M268 22v175" opacity=".6" />
      <circle cx="268" cy="108" r="42" fill="var(--ink)" />
      <g className="gate-ring">
        <circle cx="268" cy="108" r="52" strokeDasharray="2 5" strokeWidth="2" />
        <circle cx="268" cy="108" r="58" strokeDasharray="70 114" strokeWidth="2" />
      </g>
      <path d="M257 103V92a11 11 0 0 1 22 0v11" strokeWidth="3" />
      <rect x="250" y="103" width="36" height="28" rx="5" fill="var(--sand)" />
      <path d="M268 113v8" stroke="var(--ink)" strokeWidth="4" />
      <g opacity=".65">
        <circle cx="405" cy="108" r="32" fill="var(--ink)" />
        <circle cx="405" cy="100" r="8" />
        <path d="M389 125a16 16 0 0 1 32 0" />
      </g>
    </>
  );
}

export function InterestDemo({ topic }: { topic: Interest }) {
  const [active, setActive] = useState(false);
  const id = topic.kind + "-result";
  return (
    <div className="study-demo" data-active={active}>
      <svg viewBox="0 0 480 216" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
        {topic.kind === "readings" && <Meters active={active} />}
        {topic.kind === "agent" && <Coverage />}
        {topic.kind === "permissions" && <PermissionGate />}
      </svg>
      <div className="study-controls">
        <output id={id} aria-live="polite">{active ? topic.after : topic.before}</output>
        <button type="button" aria-controls={id} onClick={() => setActive(!active)}>
          {active ? topic.reset : topic.action}
        </button>
      </div>
    </div>
  );
}
