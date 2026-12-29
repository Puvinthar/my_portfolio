"use client";

import { useRef } from "react";
import { chapters, windows } from "@/lib/chapters";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const clamp = gsap.utils.clamp(0, 1);
const phase = (p: number, [a, b]: readonly number[]) => clamp((p - a) / (b - a));

export function FilmStage() {
  const ref = useRef<HTMLVideoElement>(null);
  useGSAP(() => {
    const reel = ref.current;
    const story = reel?.closest<HTMLElement>(".story");
    if (!reel || !story) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const sections = chapters.map(c => document.getElementById(c.id)!);
      const cards = Array.from(story.querySelectorAll<HTMLElement>(".study"));
      const jobs = Array.from(story.querySelectorAll<HTMLElement>("[data-year]"));
      const year = story.querySelector<HTMLElement>(".year")!;
      const labels = story.querySelectorAll<HTMLElement>(".pad span");
      const points = chapters.map((c, i) => [
        [0, c.start, c.focus], ...c.beats, [1, c.end, chapters[i+1]?.focus ?? c.focus],
      ]);
      let bounds: number[] = [], jobTops: number[] = [], cardTops: number[] = [];
      let height = 0, frame = 0, seekFrame = 0, target = 0, disposed = false;
      const seek = () => {
        seekFrame = 0;
        if (!Number.isFinite(reel.duration) || reel.seeking || reel.error) return;
        const next = Math.min(reel.duration - 0.042, target);
        if (next >= 0 && Math.abs(next - reel.currentTime) >= 1 / 48) reel.currentTime = next;
      };
      const queue = () => { if (!seekFrame) seekFrame = requestAnimationFrame(seek); };
      const draw = () => {
        frame = 0;
        const y = Math.max(0, window.scrollY);
        let i = 0;
        while (i < sections.length - 1 && y >= bounds[i+1]) i++;
        const id = chapters[i].id;
        const p = phase(y, [bounds[i], bounds[i+1]]);
        const stops = points[i];
        const j = stops.findIndex((s, index) => index > 0 && s[0] >= p);
        const a = stops[j-1], b = stops[j];
        const mix = phase(p, [a[0], b[0]]);
        target = a[1] + (b[1] - a[1]) * mix;
        queue();
        story.dataset.chapter = id;
        reel.style.objectPosition = (a[2] + (b[2] - a[2]) * mix) + "% 50%";
        const hero = i === 0 ? p : 1;
        const origin = i === 1 ? p : i > 1 ? 1 : 0;
        const push = phase(hero, windows.push) - phase(hero, windows.pull);
        reel.style.transformOrigin = "78% 48%";
        reel.style.transform = "scale(" + (1 + push * 0.88) + ")";
        story.style.setProperty("--reveal", String(1 - phase(hero, [0.37, 0.54])));
        story.style.setProperty("--word", String(phase(origin, windows.letters) - phase(origin, windows.exit)));
        story.style.setProperty("--progress", String(clamp(y / bounds[sections.length])));
        labels.forEach((label, k) => {
          const turn = (hero - k * 0.14) / 0.035;
          label.style.transform = "rotateX(" + 90 * (1 - clamp(turn + 1) - clamp(turn - 3)) + "deg)";
        });
        cards.slice(0, -1).forEach((card, k) => {
          const t = phase(y, [cardTops[k+1] - height, cardTops[k+1] - 100]);
          card.style.setProperty("--scale", String(1 - 0.04 * t));
        });
        const active = jobTops.filter(top => top <= y + height * 0.42).length - 1;
        const value = jobs[Math.max(active, 0)].dataset.year ?? "";
        if (value !== year.textContent) {
          year.textContent = value;
          year.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], 240);
        }
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
      const measure = () => {
        if (disposed) return;
        height = window.innerHeight;
        const top = (element: HTMLElement) => element.getBoundingClientRect().top + window.scrollY;
        const end = Math.max(1, document.documentElement.scrollHeight - height);
        bounds = sections.map((section, i) => i === 0 ? 0 : Math.min(end - 1, top(section) - (i === sections.length - 1 ? height * 0.7 : 80)));
        bounds.push(end);
        jobTops = jobs.map(top);
        cards.forEach(card => card.classList.remove("stacked"));
        cardTops = cards.map(top);
        const fits = cards.map(card => card.offsetHeight < height - 125);
        cards.forEach(card => card.classList.toggle("stacked", fits.every(Boolean)));
        schedule();
      };
      const observer = new ResizeObserver(measure);
      const failed = () => {
        story.classList.add("poster-only");
        reel.style.visibility = "hidden";
      };
      story.classList.add("cinematic");
      sections.forEach(section => observer.observe(section));
      reel.addEventListener("loadedmetadata", measure);
      reel.addEventListener("seeked", queue);
      reel.addEventListener("error", failed);
      window.addEventListener("resize", measure);
      window.addEventListener("pageshow", measure);
      window.addEventListener("scroll", schedule, { passive: true });
      reel.preload = "auto";
      reel.src = "/film/Practice.mp4";
      reel.load();
      document.fonts.ready.then(measure);
      measure();
      return () => {
        disposed = true;
        observer.disconnect();
        window.removeEventListener("resize", measure);
        window.removeEventListener("pageshow", measure);
        window.removeEventListener("scroll", schedule);
        reel.removeEventListener("loadedmetadata", measure);
        reel.removeEventListener("seeked", queue);
        reel.removeEventListener("error", failed);
        cancelAnimationFrame(frame);
        cancelAnimationFrame(seekFrame);
        reel.removeAttribute("src");
        reel.load();
        reel.removeAttribute("style");
        story.classList.remove("cinematic", "poster-only");
        story.removeAttribute("style");
        delete story.dataset.chapter;
        cards.forEach(card => card.classList.remove("stacked"));
        labels.forEach(label => label.removeAttribute("style"));
      };
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div className="stage" aria-hidden="true">
    <video ref={ref} muted playsInline preload="none" poster="/film/Opening.jpg" />
    <div className="shade" />
  </div>;
}
