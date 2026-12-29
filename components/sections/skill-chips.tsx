"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, FINE_POINTER, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { duration, ease, stagger } from "@/lib/motion";
import { subscribePointer } from "@/lib/pointer";

const RADIUS_PX = 140;
const LIFT_PX = 6;

/**
 * Skill groups stagger in. On desktop with a mouse, chips near the cursor
 * lift and glow, scaled by distance; the pointer is only tracked while the
 * section is on screen.
 */
export function SkillChips({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.from(gsap.utils.toArray<HTMLElement>("[data-skill-group]", root), {
          y: 24,
          autoAlpha: 0,
          duration: duration.standard,
          ease: ease.soft,
          stagger: stagger.loose,
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        });
      });

      mm.add(`${DESKTOP_MOTION} and ${FINE_POINTER}`, () => {
        const chips = gsap.utils.toArray<HTMLElement>("[data-chip]", root).map((chip) => ({
          chip,
          lift: gsap.quickTo(chip, "y", { duration: duration.micro, ease: ease.soft }),
          glow: gsap.quickTo(chip.querySelector("[data-chip-glow]"), "opacity", {
            duration: duration.micro,
            ease: ease.soft,
          }),
        }));

        const onPointer = (x: number, y: number) => {
          for (const { chip, lift, glow } of chips) {
            const bounds = chip.getBoundingClientRect();
            const distance = Math.hypot(
              x - (bounds.left + bounds.width / 2),
              y - (bounds.top + bounds.height / 2),
            );
            const strength = Math.max(0, 1 - distance / RADIUS_PX);
            lift(-LIFT_PX * strength);
            glow(strength);
          }
        };

        let unsubscribe: (() => void) | undefined;
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            unsubscribe?.();
            unsubscribe = self.isActive ? subscribePointer(onPointer) : undefined;
            if (!self.isActive) {
              chips.forEach(({ lift, glow }) => {
                lift(0);
                glow(0);
              });
            }
          },
        });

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
