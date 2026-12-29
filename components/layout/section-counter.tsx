"use client";

import { useActiveSection } from "@/lib/active-section";
import { sections } from "@/lib/site";

const pad = (value: number) => String(value).padStart(2, "0");

/** Decorative "03 / 07" in the corner; the nav's aria-current carries the same information. */
export function SectionCounter() {
  const active = useActiveSection();
  if (active < 0) return null;

  return (
    <p
      aria-hidden="true"
      className="label-mono pointer-events-none fixed right-gutter bottom-6 z-40 hidden tabular-nums md:block"
    >
      <span className="text-fg">{pad(active + 1)}</span> / {pad(sections.length)}
    </p>
  );
}
