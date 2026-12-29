"use client";

import { useRef, useState, type RefObject } from "react";
import { getActiveSection, subscribeActiveSection } from "@/lib/active-section";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";
import { subscribePointer } from "@/lib/pointer";
import { trackScrollVelocity } from "@/lib/scroll-velocity";
import { sections, type SectionId } from "@/lib/site";
import { createBackgroundRenderer, type BackgroundUniforms } from "@/lib/webgl/renderer";

type Mood = { intensity: number; interact: number; calm: number; scrim: number };

const STRONG: Mood = { intensity: 1, interact: 1, calm: 0, scrim: 0.05 };
const FAINT: Mood = { intensity: 0.45, interact: 0, calm: 0, scrim: 0.45 };
const PINNED: Mood = { intensity: 0.4, interact: 0, calm: 1, scrim: 0.5 };

// Hero and Contact are vivid and follow the cursor; everything in between is
// faint, and calm while a pinned or scrubbed sequence plays.
const MOODS: Record<SectionId, Mood> = {
  top: STRONG,
  about: FAINT,
  experience: PINNED,
  projects: { ...FAINT, calm: 0.5 },
  "ai-workflow": PINNED,
  skills: FAINT,
  contact: STRONG,
};

const SCALE_STEPS = [0.6, 0.45, 0.33];
const SLOW_FRAME_MS = 20;
const SLOW_FRAMES_BEFORE_STEP = 90;
const WARMUP_FRAMES = 60;
const RESIZE_DEBOUNCE_MS = 150;

function moodFor(index: number): Mood {
  const section = sections[index];
  return section ? MOODS[section.id] : FAINT;
}

export function WebGLBackground({
  scrimRef,
  onUnavailable,
}: {
  scrimRef: RefObject<HTMLDivElement | null>;
  onUnavailable: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fpsRef = useRef<HTMLOutputElement>(null);
  const [debug] = useState(
    () =>
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).has("bgdebug"),
  );

  useGSAP(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = createBackgroundRenderer(canvas, SCALE_STEPS[0]);
    if (!renderer) {
      onUnavailable();
      return;
    }

    const root = document.documentElement;
    const scrim = scrimRef.current;
    const initial = moodFor(getActiveSection());
    const u: BackgroundUniforms = {
      time: 0,
      mouseX: 0.5,
      mouseY: 0.6,
      scroll: 0,
      velocity: 0,
      intensity: initial.intensity,
      interact: initial.interact,
      calm: initial.calm,
    };
    if (scrim) gsap.set(scrim, { opacity: initial.scrim });

    const unsubscribeMood = subscribeActiveSection(() => {
      const mood = moodFor(getActiveSection());
      const tween = { duration: duration.large, ease: ease.state, overwrite: "auto" as const };
      gsap.to(u, { intensity: mood.intensity, interact: mood.interact, calm: mood.calm, ...tween });
      if (scrim) gsap.to(scrim, { opacity: mood.scrim, ...tween });
    });

    const toMouseX = gsap.quickTo(u, "mouseX", { duration: duration.large, ease: ease.soft });
    const toMouseY = gsap.quickTo(u, "mouseY", { duration: duration.large, ease: ease.soft });
    const unsubscribePointer = subscribePointer((x, y) => {
      toMouseX(x / window.innerWidth);
      toMouseY(1 - y / window.innerHeight);
    });

    const velocity = trackScrollVelocity();

    let paused = document.hidden;
    let shown = false;
    let publishedGlow = -1;
    let warmup = WARMUP_FRAMES;
    let frameAverage = 16.7;
    let slowFrames = 0;
    let step = 0;
    let fpsFrames = 0;
    let fpsElapsed = 0;

    const publishGlow = () => {
      const glow = u.intensity * (1 - u.calm * 0.4);
      if (Math.abs(glow - publishedGlow) <= 0.01) return;
      publishedGlow = glow;
      root.style.setProperty("--glow", glow.toFixed(2));
    };

    const adaptQuality = (deltaMs: number) => {
      if (warmup > 0) {
        warmup -= 1;
        return;
      }
      frameAverage += (deltaMs - frameAverage) * 0.1;
      if (frameAverage <= SLOW_FRAME_MS) {
        slowFrames = 0;
        return;
      }
      slowFrames += 1;
      if (slowFrames < SLOW_FRAMES_BEFORE_STEP) return;

      slowFrames = 0;
      frameAverage = 16.7;
      warmup = WARMUP_FRAMES;
      step += 1;
      if (step < SCALE_STEPS.length) {
        renderer.setScale(SCALE_STEPS[step]);
      } else {
        // Still too slow at the lowest scale: stop and let the CSS gradient show.
        gsap.ticker.remove(tick);
        gsap.to(canvas, { autoAlpha: 0, duration: duration.large, ease: ease.state });
      }
    };

    const reportFps = (deltaMs: number) => {
      const output = fpsRef.current;
      if (!output) return;
      fpsFrames += 1;
      fpsElapsed += deltaMs;
      if (fpsElapsed < 500) return;
      output.textContent = `${Math.round((fpsFrames * 1000) / fpsElapsed)} fps · scale ${renderer.scale}`;
      fpsFrames = 0;
      fpsElapsed = 0;
    };

    const tick = (time: number, deltaMs: number) => {
      if (paused || renderer.lost) return;

      u.time = time;
      u.scroll += (window.scrollY / window.innerHeight - u.scroll) * 0.08;
      u.velocity = gsap.utils.clamp(-1, 1, velocity.read() / 3000);
      renderer.render(u);
      publishGlow();

      if (!shown) {
        shown = true;
        gsap.to(canvas, { autoAlpha: 1, duration: duration.large, ease: ease.soft });
      }
      adaptQuality(deltaMs);
      reportFps(deltaMs);
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused) warmup = WARMUP_FRAMES;
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(renderer.resize, RESIZE_DEBOUNCE_MS);
    };

    gsap.ticker.add(tick);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      unsubscribeMood();
      unsubscribePointer();
      renderer.dispose();
      root.style.removeProperty("--glow");
    };
  });

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh w-full opacity-0"
      />
      {debug ? (
        <output
          ref={fpsRef}
          className="fixed bottom-4 left-4 z-95 rounded-md bg-surface px-3 py-2 font-mono text-xs text-fg"
        >
          measuring…
        </output>
      ) : null}
    </>
  );
}
