"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, gsap, MOBILE_MOTION, SplitText, useGSAP } from "@/lib/gsap";
import { duration, ease, stagger } from "@/lib/motion";

type SplitBy = "chars" | "words" | "lines";

const SPLIT_TYPE: Record<SplitBy, string> = {
  chars: "lines,chars",
  words: "lines,words",
  lines: "lines",
};

const STAGGER: Record<SplitBy, number> = {
  chars: stagger.tight,
  words: stagger.base,
  lines: stagger.loose,
};

const HEADING = /^H[1-6]$/;

/**
 * Text rising out of line masks. Splits each child element of the wrapper.
 * Desktop gets the split reveal, small screens a simple fade-up, reduced
 * motion nothing at all. Headings keep their accessible name via aria-label;
 * other text stays readable as-is.
 */
export function MaskReveal({
  children,
  className,
  split = "lines",
  on = "scroll",
  trigger = "self",
  start = "top 85%",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  split?: SplitBy;
  on?: "load" | "scroll";
  trigger?: "self" | "section";
  start?: string;
  delay?: number;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const targets = Array.from(root.children).filter(
        (child): child is HTMLElement => child instanceof HTMLElement,
      );
      const triggerElement = trigger === "section" ? (root.closest("section") ?? root) : root;
      const scrollTrigger =
        on === "scroll" ? { trigger: triggerElement, start, once: true } : undefined;

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        let revealed = false;
        const splits = targets.map((target) =>
          SplitText.create(target, {
            type: SPLIT_TYPE[split],
            mask: "lines",
            linesClass: "split-line",
            tag: "span",
            aria: HEADING.test(target.tagName) ? "auto" : "none",
            autoSplit: true,
            onSplit: (self) => {
              if (revealed) return;
              return gsap.from(self[split], {
                yPercent: 110,
                duration: duration.large,
                ease: ease.reveal,
                stagger: STAGGER[split],
                delay,
                scrollTrigger,
                onComplete: () => {
                  revealed = true;
                },
              });
            },
          }),
        );

        return () => splits.forEach((instance) => instance.revert());
      });

      mm.add(MOBILE_MOTION, () => {
        gsap.from(root, {
          y: 24,
          autoAlpha: 0,
          duration: duration.standard,
          ease: ease.soft,
          delay,
          scrollTrigger,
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
