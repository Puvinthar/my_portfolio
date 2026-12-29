"use client";

import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, gsap, MOBILE_MOTION, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

/**
 * About's signature motion. Desktop: one scrubbed timeline where the story's
 * words light up (0.2 to 1) while the pipeline draws stage by stage and data
 * dots travel each connector. Small screens: a fade-up and a one-shot draw.
 * Stats with a numeric `data-count-to` count up when they enter view.
 */
export function AboutMotion({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const story = root.querySelector<HTMLElement>("[data-about-story]");
        const paragraph = root.querySelector<HTMLElement>("[data-scrub-words]");
        const svg = root.querySelector<SVGSVGElement>('[data-pipeline="horizontal"]');
        if (!story || !paragraph || !svg) return;

        const paths = gsap.utils.toArray<SVGPathElement>("[data-pipeline-path]", svg);
        const nodes = gsap.utils.toArray<SVGGElement>("[data-pipeline-node]", svg);
        const dots = gsap.utils.toArray<SVGCircleElement>("[data-pipeline-dot]", svg);
        const split = SplitText.create(paragraph, { type: "words", tag: "span", aria: "none" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: story,
            start: "top 75%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        });

        tl.fromTo(split.words, { opacity: 0.2 }, { opacity: 1, duration: 1, stagger: 0.1 }, 0);

        const segment = tl.duration() / paths.length;
        nodes.forEach((node, index) => {
          tl.fromTo(node, { opacity: 0.3 }, { opacity: 1, duration: segment * 0.25 }, index * segment);
        });
        paths.forEach((path, index) => {
          const at = index * segment;
          tl.fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%", duration: segment }, at);
          const dot = dots[index];
          if (!dot) return;
          tl.set(dot, { opacity: 1 }, at).to(
            dot,
            {
              duration: segment,
              motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
            },
            at,
          );
        });

        return () => split.revert();
      });

      mm.add(MOBILE_MOTION, () => {
        const paragraph = root.querySelector<HTMLElement>("[data-scrub-words]");
        const svg = root.querySelector<SVGSVGElement>('[data-pipeline="vertical"]');

        gsap.from(paragraph, {
          y: 24,
          autoAlpha: 0,
          duration: duration.standard,
          ease: ease.soft,
          scrollTrigger: { trigger: paragraph, start: "top 85%", once: true },
        });

        if (svg) {
          gsap.fromTo(
            gsap.utils.toArray<SVGPathElement>("[data-pipeline-path]", svg),
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: duration.large,
              ease: ease.soft,
              stagger: 0.2,
              scrollTrigger: { trigger: svg, start: "top 80%", once: true },
            },
          );
        }
      });

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-count-to]", root).forEach((element) => {
          const target = Number(element.dataset.countTo);
          if (!Number.isFinite(target)) return;
          const prefix = element.dataset.prefix ?? "";
          const suffix = element.dataset.suffix ?? "";
          const counter = { value: 0 };
          gsap.to(counter, {
            value: target,
            duration: duration.large,
            ease: ease.reveal,
            scrollTrigger: { trigger: element, start: "top 85%", once: true },
            onUpdate: () => {
              element.textContent = `${prefix}${Math.round(counter.value)}${suffix}`;
            },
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
