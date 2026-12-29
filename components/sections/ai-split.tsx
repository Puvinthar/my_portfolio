"use client";

import { useRef, type ReactNode } from "react";
import {
  DESKTOP_MOTION,
  gsap,
  MOBILE_MOTION,
  ScrollTrigger,
  SplitText,
  useGSAP,
} from "@/lib/gsap";
import { duration, ease, stagger } from "@/lib/motion";

const TYPE_AT_PROGRESS = 0.6;

/** Paused timeline that types each `[data-terminal-line]`, then fills the commit grid. */
function createTyping(root: HTMLElement) {
  const lines = gsap.utils.toArray<HTMLElement>("[data-terminal-line]", root);
  const cells = gsap.utils.toArray<HTMLElement>("[data-commit-cell]", root);
  const splits = lines.map((line) =>
    SplitText.create(line, { type: "chars", tag: "span", aria: "none" }),
  );

  const timeline = gsap.timeline({ paused: true });
  splits.forEach((split, index) => {
    timeline.fromTo(
      split.chars,
      { opacity: 0 },
      { opacity: 1, duration: 0.01, stagger: 0.016 },
      index === 0 ? 0 : "+=0.18",
    );
  });
  timeline.fromTo(
    cells,
    { opacity: 0 },
    { opacity: 1, duration: duration.micro, ease: ease.soft, stagger: stagger.tight },
    "-=0.4",
  );

  return { timeline, revert: () => splits.forEach((split) => split.revert()) };
}

/**
 * AI Workflow's signature motion. Desktop: the block pins and scrubbing wipes
 * "With rules" over "Without rules" (the overlay slides in while its content
 * counter-slides, so it stays put); past 60% the terminal types and the
 * commit grid fills. Small screens: panels stack and the terminal types when
 * it scrolls into view.
 */
export function AiSplit({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const typing = createTyping(root);

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=150%",
              pin: true,
              scrub: 0.6,
              onUpdate: (self) => {
                if (self.progress > TYPE_AT_PROGRESS && typing.timeline.progress() === 0) {
                  typing.timeline.play();
                }
              },
            },
          })
          .fromTo(root.querySelector("[data-split-overlay]"), { xPercent: 100 }, { xPercent: 0 }, 0)
          .fromTo(
            root.querySelector("[data-split-overlay-inner]"),
            { xPercent: -100 },
            { xPercent: 0 },
            0,
          );

        return typing.revert;
      });

      mm.add(MOBILE_MOTION, () => {
        const typing = createTyping(root);
        ScrollTrigger.create({
          trigger: root.querySelector("[data-terminal]") ?? root,
          start: "top 80%",
          once: true,
          onEnter: () => {
            typing.timeline.play();
          },
        });
        return typing.revert;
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
