"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { gsap, REDUCED_MOTION, useGSAP } from "@/lib/gsap";

type StartTransition = (href: string) => boolean;

const PageTransitionContext = createContext<StartTransition>(() => false);

export function usePageTransition(): StartTransition {
  return useContext(PageTransitionContext);
}

const COVER_SECONDS = 0.55;
const UNCOVER_SECONDS = 0.7;
// If navigation stalls or fails, never leave the page covered.
const SAFETY_UNCOVER_SECONDS = 4;

export function PageTransition({ children }: { children: ReactNode }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<StartTransition>(() => false);
  const uncoverRef = useRef<() => void>(() => {});
  const router = useRouter();
  const pathname = usePathname();

  useGSAP(
    (_context, contextSafe) => {
      if (!contextSafe) return;
      const overlay = overlayRef.current;
      let covered = false;

      const uncover = contextSafe(() => {
        if (!covered) return;
        gsap.killTweensOf(uncover);
        gsap
          .timeline({
            onComplete: () => {
              covered = false;
            },
          })
          .set(overlay, { transformOrigin: "50% 0%" })
          .to(overlay, { scaleY: 0, duration: UNCOVER_SECONDS, ease: "power3.inOut" });
      });

      // Returns true when it has taken over the navigation.
      const start = contextSafe((href: string): boolean => {
        const url = new URL(href, window.location.href);
        if (
          url.origin !== window.location.origin ||
          url.pathname === window.location.pathname ||
          window.matchMedia(REDUCED_MOTION).matches
        ) {
          return false;
        }
        if (covered) return true;

        covered = true;
        gsap
          .timeline({
            onComplete: () => {
              router.push(`${url.pathname}${url.search}${url.hash}`);
              gsap.delayedCall(SAFETY_UNCOVER_SECONDS, uncover);
            },
          })
          .set(overlay, { transformOrigin: "50% 100%" })
          .to(overlay, { scaleY: 1, duration: COVER_SECONDS, ease: "power3.inOut" });
        return true;
      });

      startRef.current = start;
      uncoverRef.current = uncover;
    },
    { scope: overlayRef },
  );

  useGSAP(() => uncoverRef.current(), { dependencies: [pathname] });

  const startTransition = useCallback<StartTransition>(
    (href) => startRef.current(href),
    [],
  );

  return (
    <PageTransitionContext value={startTransition}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-100 bg-surface will-change-transform"
        style={{ transform: "scaleY(0)" }}
      >
        <div className="absolute inset-x-0 top-0 h-0.5 bg-accent-gradient" />
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-accent-gradient" />
      </div>
    </PageTransitionContext>
  );
}
