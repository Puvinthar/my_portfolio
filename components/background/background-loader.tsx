"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { MOTION_OK } from "@/lib/gsap";
import { supportsWebGL } from "@/lib/webgl/renderer";

const WebGLBackground = dynamic(
  () => import("@/components/background/webgl-background").then((mod) => mod.WebGLBackground),
  { ssr: false },
);

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/**
 * Global background. The CSS gradient renders immediately (and is all you get
 * with reduced motion, Save-Data or no WebGL); the WebGL layer is fetched once
 * the browser is idle after the first paint, so it never competes with the
 * headline. The scrim sits above both and is tuned per section.
 */
export function BackgroundLoader() {
  const scrimRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const onUnavailable = useCallback(() => setUnavailable(true), []);

  useEffect(() => {
    if ((navigator as NavigatorWithConnection).connection?.saveData) return;

    const motionQuery = window.matchMedia(MOTION_OK);
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;

    const enableWhenIdle = () => {
      const run = () => {
        if (motionQuery.matches && supportsWebGL()) setEnabled(true);
      };
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(run, { timeout: 2000 });
      } else {
        timeoutHandle = window.setTimeout(run, 1200);
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) enableWhenIdle();
      else setEnabled(false);
    };

    if (motionQuery.matches) enableWhenIdle();
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      window.clearTimeout(timeoutHandle);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="bg-fallback pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh"
      />
      {enabled && !unavailable ? (
        <WebGLBackground scrimRef={scrimRef} onUnavailable={onUnavailable} />
      ) : null}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-1 h-lvh bg-bg opacity-0"
      />
    </>
  );
}
