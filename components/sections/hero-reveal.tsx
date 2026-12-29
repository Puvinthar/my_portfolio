"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";
import { subscribePointer } from "@/lib/pointer";

/**
 * Hero choreography around server-rendered content:
 * - reveals `[data-reveal="hero"]` (hidden by CSS until JS runs, no flash),
 *   draws `[data-hero-rule]` and fades `[data-hero-fade]` in;
 * - desktop: `[data-hero-glow]` follows the cursor, and the section pins
 *   (no spacing) while About slides over it, scaling `[data-hero-inner]` to
 *   0.92 and fading in `[data-hero-dim]`.
 */
export function HeroReveal({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const select = (selector: string) => root.querySelector<HTMLElement>(selector);

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.set(select('[data-reveal="hero"]'), { autoAlpha: 1 });
        gsap.from(select("[data-hero-rule]"), {
          scaleX: 0,
          transformOrigin: "0% 50%",
          duration: duration.large,
          delay: 0.35,
          ease: ease.reveal,
        });
        gsap.from(select("[data-hero-fade]"), {
          y: 16,
          autoAlpha: 0,
          duration: duration.standard,
          delay: 0.6,
          ease: ease.soft,
        });
      });

      mm.add(DESKTOP_MOTION, () => {
        const section = root.closest("section");
        const glow = select("[data-hero-glow]");

        let unsubscribe: (() => void) | undefined;
        if (glow) {
          gsap.set(glow, {
            xPercent: -50,
            yPercent: -50,
            x: root.clientWidth * 0.7,
            y: root.clientHeight * 0.35,
          });
          const toX = gsap.quickTo(glow, "x", { duration: duration.large, ease: ease.soft });
          const toY = gsap.quickTo(glow, "y", { duration: duration.large, ease: ease.soft });
          unsubscribe = subscribePointer((x, y) => {
            const bounds = root.getBoundingClientRect();
            toX(x - bounds.left);
            toY(y - bounds.top);
          });
        }

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              pin: true,
              pinSpacing: false,
              scrub: true,
            },
          })
          .to(select("[data-hero-inner]"), { scale: 0.92, transformOrigin: "50% 100%" }, 0)
          .to(select("[data-hero-dim]"), { opacity: 0.75 }, 0);

        return () => unsubscribe?.();
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
