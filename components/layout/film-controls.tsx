"use client";

import { useEffect, useRef, useState } from "react";

export function FilmControls() {
  const music = useRef<HTMLAudioElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const fade = useRef(0);
  const resume = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => cancelAnimationFrame(fade.current), []);

  function sound(on: boolean) {
    const audio = music.current;
    if (!audio) return;
    cancelAnimationFrame(fade.current);
    setPlaying(on);
    setError("");
    if (on) {
      if (audio.paused) audio.volume = 0;
      audio.play().catch(() => {
        if (dialog.current?.open) return;
        setPlaying(false);
        setError("Music unavailable");
      });
    }
    const from = audio.volume;
    const start = performance.now();
    function step(now: number) {
      if (!audio) return;
      const fraction = Math.max(0, Math.min(1, (now - start) / 450));
      audio.volume = from + ((on ? 0.42 : 0) - from) * fraction;
      if (fraction < 1) fade.current = requestAnimationFrame(step);
      else if (!on) audio.pause();
    }
    fade.current = requestAnimationFrame(step);
  }

  function open() {
    const player = film.current;
    if (!player) return;
    resume.current = playing;
    cancelAnimationFrame(fade.current);
    music.current?.pause();
    setPlaying(false);
    dialog.current?.showModal();
    player.src = "/film/Practice-Film.mp4";
    player.play().catch(() => { /* Native controls remain available. */ });
  }

  function close() {
    const player = film.current;
    player?.pause();
    player?.removeAttribute("src");
    player?.load();
    opener.current?.focus({ preventScroll: true });
    if (resume.current) sound(true);
    resume.current = false;
  }

  return (
    <>
      <audio ref={music} loop preload="none" src="/film/Keystone.mp3" />
      <button className="sound noscript:hidden" aria-label="Background music" aria-pressed={playing} onClick={() => sound(!playing)}>
        <svg width="23" height="22" viewBox="0 0 23 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 8v6m5-11v16m5-13v10m5-15v20m5-13v6"/>
        </svg>
        <span>{error || (playing ? "Sound on" : "Sound off")}</span>
      </button>
      <button ref={opener} className="watch noscript:hidden" onClick={open} aria-haspopup="dialog">
        <span aria-hidden="true">▶</span> Watch film
      </button>
      <dialog ref={dialog} onClose={close} aria-label="The Architect">
        <button onClick={() => dialog.current?.close()}>Close film ×</button>
        <video ref={film} controls playsInline preload="none" aria-label="The Architect, a short animated film" />
      </dialog>
    </>
  );
}
