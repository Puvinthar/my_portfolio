"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Pins its block and scrubs a horizontal track with vertical scroll. Without JS
 * or with reduced motion, the track is a plain horizontally scrollable region.
 */
export function PinnedTrack({
  children,
  label,
  header,
}: {
  children: ReactNode;
  label: string;
  header: ReactNode;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        gsap.set(viewport, { overflow: "hidden" });

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scope.current,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .to(track, { x: () => -distance() }, 0)
          .fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1 }, 0);
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div
      ref={scope}
      className="flex min-h-svh flex-col justify-center gap-10 pt-nav pb-12"
    >
      <div className="px-gutter">{header}</div>

      <div
        ref={viewportRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto"
      >
        <div ref={trackRef} className="flex w-max gap-6 px-gutter will-change-transform">
          {children}
        </div>
      </div>

      <div className="px-gutter">
        <div className="h-px bg-border">
          <div
            ref={progressRef}
            aria-hidden="true"
            className="h-px origin-left bg-accent-gradient"
          />
        </div>
      </div>
    </div>
  );
}
