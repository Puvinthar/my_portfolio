"use client";

import { useRef, type ReactNode } from "react";
import {
  DESKTOP_MOTION,
  FINE_POINTER,
  gsap,
  MOBILE_MOTION,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";
import { subscribePointer } from "@/lib/pointer";

const STACK_GAP_PX = 24;

function stackOffset(): number {
  const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--space-nav"));
  return (Number.isFinite(nav) ? nav : 72) + STACK_GAP_PX;
}

/**
 * Stacking project cards. Desktop: every card but the last pins below the nav
 * (no spacing) until the last one arrives; each card shrinks to 0.92 and dims
 * as the next slides over it, its media drifts (parallax) and a spotlight
 * follows the cursor. Small screens: cards fade up in normal flow.
 */
export function ProjectStack({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      const last = cards[cards.length - 1];
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const offset = () => `top top+=${stackOffset()}`;

        cards.forEach((card, index) => {
          const media = card.querySelector("[data-parallax]");
          if (media) {
            gsap.fromTo(
              media,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }

          const next = cards[index + 1];
          if (!next) return;

          ScrollTrigger.create({
            trigger: card,
            start: offset,
            endTrigger: last,
            end: offset,
            pin: true,
            pinSpacing: false,
          });

          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: next, start: "top bottom", end: offset, scrub: true },
            })
            .to(card.querySelector("[data-card-inner]"), { scale: 0.92, transformOrigin: "50% 0%" }, 0)
            .to(card.querySelector("[data-card-dim]"), { opacity: 0.6 }, 0);
        });
      });

      mm.add(`${DESKTOP_MOTION} and ${FINE_POINTER}`, () => {
        const cleanups = cards.map((card) => {
          const spotlight = card.querySelector<HTMLElement>("[data-spotlight]");
          if (!spotlight) return () => {};

          gsap.set(spotlight, { xPercent: -50, yPercent: -50 });
          const toX = gsap.quickTo(spotlight, "x", { duration: duration.micro, ease: ease.soft });
          const toY = gsap.quickTo(spotlight, "y", { duration: duration.micro, ease: ease.soft });
          let unsubscribe: (() => void) | undefined;

          const onEnter = (event: PointerEvent) => {
            const bounds = card.getBoundingClientRect();
            gsap.set(spotlight, { x: event.clientX - bounds.left, y: event.clientY - bounds.top });
            gsap.to(spotlight, { opacity: 1, duration: duration.micro, ease: ease.state });
            unsubscribe = subscribePointer((x, y) => {
              const rect = card.getBoundingClientRect();
              toX(x - rect.left);
              toY(y - rect.top);
            });
          };
          const onLeave = () => {
            unsubscribe?.();
            unsubscribe = undefined;
            gsap.to(spotlight, { opacity: 0, duration: duration.micro, ease: ease.state });
          };

          card.addEventListener("pointerenter", onEnter);
          card.addEventListener("pointerleave", onLeave);
          return () => {
            unsubscribe?.();
            card.removeEventListener("pointerenter", onEnter);
            card.removeEventListener("pointerleave", onLeave);
          };
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });

      mm.add(MOBILE_MOTION, () => {
        cards.forEach((card) => {
          gsap.from(card, {
            y: 32,
            autoAlpha: 0,
            duration: duration.standard,
            ease: ease.soft,
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
        });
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
