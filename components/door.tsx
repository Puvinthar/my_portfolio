"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { REDUCED_MOTION } from "@/lib/gsap";

export function Door({ slug, children }: { slug: string; children: ReactNode }) {
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <a href={`#${slug}`} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          window.matchMedia(REDUCED_MOTION).matches) return;
      const target = document.getElementById(slug);
      if (!target) return;
      event.preventDefault();
      const door = event.currentTarget;
      door.classList.add("opened");
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        door.classList.remove("opened");
        window.location.hash = slug;
        target.scrollIntoView();
        target.focus({ preventScroll: true });
      }, 550);
    }}>{children}</a>
  );
}
