"use client";

import { useRef } from "react";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";
import { subscribePointer } from "@/lib/pointer";

const CURSOR_QUERY = `${FINE_POINTER} and ${MOTION_OK}`;
const INTERACTIVE = "a, button, [role='button'], summary, label, input, select, textarea";

/**
 * Dot-and-ring cursor for mouse users with motion allowed. The ring grows
 * over links and buttons. The native cursor is hidden only while this runs
 * (via `html.has-custom-cursor`), so touch, reduced motion and no-JS keep it.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(CURSOR_QUERY, () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      const root = document.documentElement;
      root.classList.add("has-custom-cursor");
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

      const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: ease.soft });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: ease.soft });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: ease.soft });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: ease.soft });

      let visible = false;
      const show = (value: boolean) => {
        if (value === visible) return;
        visible = value;
        gsap.to([dot, ring], { autoAlpha: value ? 1 : 0, duration: duration.micro, ease: ease.state });
      };

      const unsubscribe = subscribePointer((x, y) => {
        if (!visible) gsap.set([dot, ring], { x, y });
        dotX(x);
        dotY(y);
        ringX(x);
        ringY(y);
        show(true);
      });

      const onPointerOver = (event: PointerEvent) => {
        const interactive = event.target instanceof Element && event.target.closest(INTERACTIVE);
        const vars = { duration: duration.micro, ease: ease.state, overwrite: "auto" as const };
        gsap.to(ring, { scale: interactive ? 1.8 : 1, ...vars });
        gsap.to(dot, { scale: interactive ? 0 : 1, ...vars });
      };
      const onLeaveWindow = () => show(false);

      document.addEventListener("pointerover", onPointerOver, { passive: true });
      root.addEventListener("mouseleave", onLeaveWindow);

      return () => {
        unsubscribe();
        document.removeEventListener("pointerover", onPointerOver);
        root.removeEventListener("mouseleave", onLeaveWindow);
        root.classList.remove("has-custom-cursor");
      };
    });

    return () => mm.revert();
  });

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-90 size-9 rounded-full border border-fg/60 opacity-0"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-90 size-1.5 rounded-full bg-fg opacity-0"
      />
    </>
  );
}
