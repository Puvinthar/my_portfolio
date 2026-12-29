"use client";

import { useEffect } from "react";
import { drawSystem } from "@/lib/system-view";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
function smooth(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function nearest(rects: DOMRect[], anchor: number) {
  let distance = Infinity;
  let index = 0;
  rects.forEach(({ top, bottom }, i) => {
    const delta = Math.abs((top + bottom) / 2 - anchor);
    if (delta < distance) {
      distance = delta;
      index = i;
    }
  });
  return index;
}

export function StudioMotion() {
  useEffect(() => {
    const element = (selector: string) => document.querySelector<HTMLElement>(selector)!;
    const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const clock = element("#clock");
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata",
    });
    const tick = () => { clock.textContent = formatter.format(new Date()) + " IST"; };
    tick();
    const interval = window.setInterval(tick, 15000);

    const dust = element("#dust");
    for (let i = 0; i < 36; i++) {
      const mote = document.createElement("i");
      mote.style.left = Math.random() * 96 + "%";
      mote.style.top = Math.random() * 95 + "%";
      mote.style.animationDelay = -Math.random() * 10 + "s";
      dust.append(mote);
    }

    const home = element("#home");
    const stage = element(".stage");
    const hero = element(".hero");
    const intro = element(".intro");
    const bottom = element(".bottom");
    const desk = element(".deskShot");
    const glass = element(".glass");
    const terminal = element(".terminal");
    const header = element("header");
    const bar = element(".progress");
    const links = Array.from(header.querySelectorAll("nav a[href]")) as HTMLAnchorElement[];
    const anchors = links.map(link => element(link.hash));
    const model = element(".model");
    const shots = all(".items article");
    const jobs = all("[data-year]");
    const year = element("#year");
    const about = element("#about");
    const portrait = element("figure img");
    const footer = element("footer");
    const canvas = model.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");

    let active = -1;
    let progress = 0;
    let visible = false;
    let dirty = true;
    let frame = 0;
    let last = 0;

    function update(still: boolean) {
      const height = window.innerHeight;
      const y = window.scrollY;
      const x = still ? 0 : clamp(1.045 * y / Math.max(1, home.offsetHeight - stage.offsetHeight));
      const total = clamp(y / Math.max(1, document.documentElement.scrollHeight - height));
      const rect = model.getBoundingClientRect();
      const work = shots.map(item => item.getBoundingClientRect());
      const index = nearest(work, height * (window.innerWidth < 761 ? 0.7 : 0.49));
      const job = nearest(jobs.map(item => item.getBoundingClientRect()), height * 0.49);
      const nextYear = jobs[job].dataset.year!;
      const aboutTop = about.getBoundingClientRect().top;
      const footerTop = footer.getBoundingClientRect().top;
      const current = anchors.findIndex(anchor => {
        const bounds = anchor.getBoundingClientRect();
        return bounds.top <= height * 0.32 && bounds.bottom > height * 0.32;
      });

      header.classList.toggle("down", y > 50);
      bar.style.transform = "scaleX(" + total + ")";
      links.forEach((link, i) => link.classList.toggle("active", i === current));

      // The screen's centre in the original desk illustration is at 51.2%, 38.3%.
      const zoom = smooth((x - 0.49) / 0.51);
      hero.style.transform = `scale(${1 + smooth(x * 1.9) * 0.44})`;
      intro.style.opacity = bottom.style.opacity = String(1 - smooth(x * 4));
      intro.style.transform = `translateY(${-55 * clamp(x * 4)}px)`;
      desk.style.opacity = String(smooth((x - 0.21) * 5));
      glass.style.transform = `translate(${-1.2 * zoom}%, ${11.7 * zoom}%) scale(${1 + zoom ** 2 * 2.96})`;
      terminal.style.transform = `scale(${1 - 0.39 * zoom})`;
      terminal.style.setProperty("--load", String(smooth((x - 0.3) * 2)));
      terminal.style.opacity = String(1 - smooth((x - 0.88) * 8.34));
      desk.classList.toggle("complete", x > 0.94);
      portrait.style.transform = still ? "" : `scale(1.12) translateY(${(clamp(1 - aboutTop / height) - 0.5) * 8}%)`;
      footer.style.setProperty("--rise", still ? "0%" : 3.5 * clamp(footerTop / height) + "%");

      if (year.textContent !== nextYear) {
        year.textContent = nextYear;
        if (!still) year.animate([{ opacity: 0.2, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 360);
      }
      visible = !!ctx && rect.bottom > 0 && rect.top < height;
      progress = clamp((height - work[index].top) / (height + work[index].height));
      if (active !== index) {
        active = index;
        element("#current").textContent = String(index + 1).padStart(2, "0") + " / 05";
        element("#modelName").textContent = shots[index].dataset.visual!;
      }
    }

    function render(time: number) {
      frame = 0;
      const still = reduced.matches || window.innerHeight <= 560;
      if (dirty) update(still);
      if (ctx && visible && (dirty || time - last > 32)) {
        drawSystem(ctx, active, still ? 0 : time / 1000, still ? 0 : progress);
        last = time;
      }
      dirty = false;
      if (visible && !still) frame = requestAnimationFrame(render);
    }

    function refresh() {
      dirty = true;
      if (!frame) frame = requestAnimationFrame(render);
    }

    const size = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      refresh();
    });
    size.observe(model);

    // Reveal once, without hiding any content before the observer runs.
    const running = new Set<Animation>();
    const stopEntrances = () => {
      running.forEach(animation => animation.cancel());
      running.clear();
    };
    const enter = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        enter.unobserve(target);
        if (reduced.matches || window.innerHeight <= 560 || target.contains(document.activeElement)) continue;
        const compact = window.innerWidth < 761;
        const reveal = (node: Element, x: number, y: number, delay = 0) => {
          const animation = node.animate([
            { opacity: 0.45, transform: "translate(" + (compact ? 0 : x) + "px," + (compact ? 6 : y) + "px)" },
            { opacity: 1, transform: "none" },
          ], { duration: compact ? 360 : 500, delay, fill: "backwards", easing: "cubic-bezier(.22,.75,.25,1)" });
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        };
        if (target.matches(".timeline article")) {
          reveal(target, -12, 0);
        } else if (target.matches(".study, .project-group, .project-feature")) {
          // Put the question or project first, followed by its supporting material.
          Array.from(target.children).forEach((part, index) => reveal(part, 0, 12, index * 70));
        } else if (target.matches(".items article")) {
          reveal(target, 0, 8);
        } else if (target.matches(".contactLinks")) {
          reveal(target, 0, 8, 70);
        } else {
          reveal(target, 0, 12);
        }
      }
    }, { threshold: 0, rootMargin: "0px 0px -4% 0px" });
    all("section h2, #about h2 + p, .project-feature, .project-group, .timeline article, " +
      ".items article, .study, footer h2, .contactLinks").forEach(item => enter.observe(item));
    reduced.addEventListener("change", stopEntrances);

    const events = ["scroll", "resize", "load", "pageshow"];
    events.forEach(event => window.addEventListener(event, refresh, { passive: true }));
    reduced.addEventListener("change", refresh);
    document.addEventListener("toggle", refresh, true);
    refresh();

    return () => {
      events.forEach(event => window.removeEventListener(event, refresh));
      document.removeEventListener("toggle", refresh, true);
      reduced.removeEventListener("change", refresh);
      clearInterval(interval);
      cancelAnimationFrame(frame);
      size.disconnect();
      enter.disconnect();
      reduced.removeEventListener("change", stopEntrances);
      stopEntrances();
      dust.replaceChildren();
    };
  }, []);

  return null;
}
