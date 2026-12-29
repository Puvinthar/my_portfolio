"use client";

import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<RefObject<Lenis | null> | null>(null);

export function useLenisRef(): RefObject<Lenis | null> {
  const ref = useContext(LenisContext);
  if (!ref) {
    throw new Error("useLenisRef must be used inside <SmoothScrollProvider>");
  }
  return ref;
}

function getSamePageHashTarget(event: MouseEvent): HTMLElement | null {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    !(event.target instanceof Element)
  ) {
    return null;
  }

  const link = event.target.closest<HTMLAnchorElement>("a[href*='#']");
  if (!link || (link.target && link.target !== "_self")) return null;

  const url = new URL(link.href);
  if (
    url.origin !== window.location.origin ||
    url.pathname !== window.location.pathname ||
    url.hash.length < 2
  ) {
    return null;
  }

  return document.getElementById(decodeURIComponent(url.hash.slice(1)));
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia(MOTION_OK);
    let lenis: Lenis | null = null;
    let disposed = false;

    const tick = (time: number) => lenis?.raf(time * 1000);

    const start = () => {
      if (lenis) return;
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
    };

    const stop = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenis = null;
      lenisRef.current = null;
    };

    const syncWithMotionPreference = () =>
      motionQuery.matches ? start() : stop();

    // Capture phase so this runs before next/link's click handler, which bails
    // out when the event is already default-prevented.
    const onClick = (event: MouseEvent) => {
      const target = getSamePageHashTarget(event);
      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, "", `#${target.id}`);

      const focusTarget = () => target.focus({ preventScroll: true });

      // Wait a frame so anything that reacted to this click (e.g. the mobile
      // menu closing and restarting Lenis) has settled before scrolling.
      requestAnimationFrame(() => {
        if (lenis) {
          lenis.scrollTo(target, { onComplete: focusTarget });
        } else {
          target.scrollIntoView();
          focusTarget();
        }
      });
    };

    syncWithMotionPreference();
    motionQuery.addEventListener("change", syncWithMotionPreference);
    document.addEventListener("click", onClick, { capture: true });
    document.fonts.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh();
    });

    return () => {
      disposed = true;
      motionQuery.removeEventListener("change", syncWithMotionPreference);
      document.removeEventListener("click", onClick, { capture: true });
      stop();
    };
  }, []);

  return <LenisContext value={lenisRef}>{children}</LenisContext>;
}
