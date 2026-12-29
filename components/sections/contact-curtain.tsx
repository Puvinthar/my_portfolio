"use client";

import { useRef, type ReactNode } from "react";
import { useLenisRef } from "@/components/providers/smooth-scroll-provider";
import { DESKTOP_MOTION, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Contact sits still beneath Skills while Skills scrolls away like a curtain.
 * Done with transforms only: as the section scrolls up into view, its content
 * counter-translates by the same distance, so it stays fixed in the viewport
 * under the opaque Skills section (which has the higher z-index). If keyboard
 * focus lands inside before the reveal finishes, jump to the revealed state so
 * the focus ring is never hidden.
 */
export function ContactCurtain({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();

  useGSAP(
    () => {
      const root = scope.current;
      const section = root?.closest("section");
      if (!root || !section) return;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const tween = gsap.fromTo(
          root,
          { yPercent: -100 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: true },
          },
        );
        const trigger = tween.scrollTrigger;

        const onFocusIn = () => {
          if (!trigger || trigger.progress >= 1) return;
          const lenis = lenisRef.current;
          if (lenis) lenis.scrollTo(trigger.end, { immediate: true });
          else window.scrollTo(0, trigger.end);
          ScrollTrigger.update();
        };
        section.addEventListener("focusin", onFocusIn);
        return () => section.removeEventListener("focusin", onFocusIn);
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
