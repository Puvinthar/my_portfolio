"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { trackScrollVelocity } from "@/lib/scroll-velocity";

const MAX_BOOST = 5;
const MAX_SKEW = 8;

/**
 * Infinite marquee whose speed and skew follow scroll velocity. The second
 * copy exists only for the seamless loop and is hidden from assistive tech.
 * With reduced motion or no JS it is a static, wrapping list.
 */
export function Marquee({
  items,
  direction = 1,
  speed = 40,
  label,
  decorative = false,
  className = "",
  itemClassName = "",
}: {
  items: readonly string[];
  /** 1 moves left, -1 moves right. */
  direction?: 1 | -1;
  /** Base speed in px/s. */
  speed?: number;
  label?: string;
  decorative?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const root = rootRef.current;
        const track = root?.querySelector<HTMLElement>("[data-marquee-track]");
        const list = root?.querySelector<HTMLElement>("[data-marquee-list]");
        if (!root || !track || !list) return;

        let width = list.offsetWidth;
        const observer = new ResizeObserver(() => {
          width = list.offsetWidth;
        });
        observer.observe(list);

        const velocity = trackScrollVelocity();
        const setX = gsap.quickSetter(track, "x", "px");
        const skewTo = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3.out" });
        let x = 0;

        const tick = (_time: number, deltaMs: number) => {
          const v = velocity.read();
          const boost = 1 + Math.min(Math.abs(v) / 300, MAX_BOOST);
          x = gsap.utils.wrap(-width, 0, x - direction * speed * boost * (deltaMs / 1000));
          setX(x);
          skewTo(gsap.utils.clamp(-MAX_SKEW, MAX_SKEW, -v / 250));
        };

        // Only tick while the marquee is on screen.
        let running = false;
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive === running) return;
            running = self.isActive;
            if (running) gsap.ticker.add(tick);
            else gsap.ticker.remove(tick);
          },
        });

        return () => {
          gsap.ticker.remove(tick);
          observer.disconnect();
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const listClass =
    "flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-2 noscript:shrink noscript:flex-wrap noscript:gap-y-2";

  const renderItems = () =>
    items.map((item) => (
      <li key={item} className={`flex items-center ${itemClassName}`}>
        <span className="whitespace-nowrap">{item}</span>
        <span aria-hidden="true" className="mx-6 size-1 rounded-full bg-fg-muted/50" />
      </li>
    ));

  return (
    <div
      ref={rootRef}
      aria-hidden={decorative || undefined}
      className={`overflow-hidden ${className}`}
    >
      <div
        data-marquee-track
        className="flex w-max will-change-transform motion-reduce:w-auto noscript:w-auto"
      >
        <ul data-marquee-list aria-label={decorative ? undefined : label} className={listClass}>
          {renderItems()}
        </ul>
        <ul aria-hidden="true" className={`${listClass} motion-reduce:hidden noscript:hidden`}>
          {renderItems()}
        </ul>
      </div>
    </div>
  );
}
