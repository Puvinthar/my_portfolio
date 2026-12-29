"use client";

import { useEffect, useRef } from "react";

export function ThemeToggle() {
  const button = useRef<HTMLButtonElement>(null);

  function syncTheme() {
    const root = document.documentElement;
    const dark = root.dataset.theme === "espresso";
    button.current?.setAttribute("aria-pressed", String(dark));
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
  }

  useEffect(syncTheme, []);

  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "espresso" ? "sandalwood" : "espresso";
    root.dataset.theme = theme;
    syncTheme();
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The toggle still works when storage is blocked.
    }
  }

  return (
    <button
      ref={button}
      type="button"
      aria-label="Espresso dark mode"
      aria-pressed="false"
      title="Switch between Sandalwood and Espresso"
      onClick={toggle}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-accent hover:bg-surface-2 noscript:hidden"
    >
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="theme-moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        <g className="theme-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </g>
      </svg>
    </button>
  );
}
