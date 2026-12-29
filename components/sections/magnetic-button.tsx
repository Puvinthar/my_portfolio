"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, FINE_POINTER, gsap, useGSAP } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";
import { subscribePointer } from "@/lib/pointer";

const PULL = 0.35;
const LABEL_PULL = 0.15;

/** A link that leans toward the cursor while hovered (desktop, mouse, motion allowed). */
export function MagneticButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const link = linkRef.current;
      const label = link?.querySelector<HTMLElement>("[data-magnet-label]");
      if (!link || !label) return;
      const mm = gsap.matchMedia();

      mm.add(`${DESKTOP_MOTION} and ${FINE_POINTER}`, () => {
        const options = { duration: duration.standard, ease: ease.reveal };
        const toX = gsap.quickTo(link, "x", options);
        const toY = gsap.quickTo(link, "y", options);
        const toLabelX = gsap.quickTo(label, "x", options);
        const toLabelY = gsap.quickTo(label, "y", options);
        let unsubscribe: (() => void) | undefined;

        const move = (x: number, y: number) => {
          const bounds = link.getBoundingClientRect();
          const dx = x - (bounds.left + bounds.width / 2);
          const dy = y - (bounds.top + bounds.height / 2);
          toX(dx * PULL);
          toY(dy * PULL);
          toLabelX(dx * LABEL_PULL);
          toLabelY(dy * LABEL_PULL);
        };
        const onEnter = () => {
          unsubscribe = subscribePointer(move);
        };
        const onLeave = () => {
          unsubscribe?.();
          unsubscribe = undefined;
          toX(0);
          toY(0);
          toLabelX(0);
          toLabelY(0);
        };

        link.addEventListener("pointerenter", onEnter);
        link.addEventListener("pointerleave", onLeave);
        return () => {
          unsubscribe?.();
          link.removeEventListener("pointerenter", onEnter);
          link.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: linkRef },
  );

  return (
    <a
      ref={linkRef}
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-full px-8 font-medium ${className}`}
    >
      <span data-magnet-label className="inline-block">
        {children}
      </span>
    </a>
  );
}
