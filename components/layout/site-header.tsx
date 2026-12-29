"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/site";

export function SiteHeader({ name }: { name: string }) {
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState<"off" | "on" | "unavailable">("off");

  useEffect(() => {
    if (!open) return;
    const links = nav.current;
    const current = links?.querySelector<HTMLAnchorElement>("a.active") ?? links?.querySelector("a");
    current?.focus({ preventScroll: true });
    const desktop = matchMedia("(min-width: 1021px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    const dismiss = (event: MouseEvent) => {
      if (event.target !== menu.current) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    };
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  async function toggleSound() {
    const player = audio.current;
    if (!player) return;
    player.volume = 0.25;
    try {
      if (player.paused) await player.play();
      else player.pause();
    } catch {
      setSound("unavailable");
    }
  }

  return (
    <>
      <header>
        <a className="logo" href="#home" aria-label={name + " home"}>
          <svg viewBox="0 0 72 40" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M1 37 13 3H42L33 25H17l-4 12ZM20 17h7l2-6h-7ZM44 3H71L68 12H49l-1 3 17 9-5 13H26l3-9h22l1-2-16-8z" />
          </svg>
        </a>
        <nav id="nav" ref={nav} className={open ? "open" : undefined} aria-label="Primary">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href}>
              <span className="chapterNo" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="chapterTitle">{item.label}</span>
              <span className="chapterFrame" aria-hidden="true">
                <span>
                  {item.href === "#projects" && (
                    <svg viewBox="0 0 28 18" fill="none" stroke="currentColor">
                      <ellipse cx="14" cy="9" rx="12" ry="5" transform="rotate(-24 14 9)" />
                      <circle cx="14" cy="9" r="3" fill="currentColor" />
                      <circle cx="24" cy="3" r="1.6" fill="currentColor" />
                    </svg>
                  )}
                  {item.href === "#skills" && (
                    <svg viewBox="0 0 28 18" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 4 2 9l6 5m12-10 6 5-6 5M16 2l-4 14" />
                    </svg>
                  )}
                </span>
              </span>
            </a>
          ))}
        </nav>
        <div className="tools">
          <button id="sound" onClick={toggleSound} aria-pressed={sound === "on"} aria-label="Toggle music">
            <i /><i /><i /><i /><i />
            <span>{sound === "unavailable" ? "Unavailable" : "Sound " + sound}</span>
          </button>
          <a className="talk" href="#contact">Contact <span>↗</span></a>
          <button className="menu" ref={menu} aria-expanded={open} aria-controls="nav"
            onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
        <div className="progress" />
      </header>
      <audio ref={audio} src="/studio/meowmusic-589102.mp3" loop preload="none"
        onPlay={() => setSound("on")} onPause={() => setSound("off")} />
    </>
  );
}
