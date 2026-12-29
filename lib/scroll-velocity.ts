import { ScrollTrigger } from "@/lib/gsap";

export type ScrollVelocity = {
  /** Smoothed scroll velocity in px/s. Call once per frame; it decays to 0 when scrolling stops. */
  read(): number;
};

/**
 * Tracks page scroll velocity. Call inside a gsap context (useGSAP or
 * matchMedia) so the underlying ScrollTrigger is cleaned up with it.
 */
export function trackScrollVelocity(smoothing = 0.12): ScrollVelocity {
  let raw = 0;
  let value = 0;

  ScrollTrigger.create({
    start: 0,
    end: "max",
    refreshPriority: -1,
    onUpdate: (self) => {
      raw = self.getVelocity();
    },
  });

  return {
    read() {
      raw *= 0.92;
      value += (raw - value) * smoothing;
      return value;
    },
  };
}
