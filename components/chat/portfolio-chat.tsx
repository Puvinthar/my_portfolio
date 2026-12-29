"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { getStudio } from "@/lib/content/load";
import type { Reply } from "@/worker/chat";
import styles from "./portfolio-chat.module.css";

type Turn = { question: string; reply?: Reply; error?: string };
type Verification = {
  render: (el: HTMLElement, options: {
    sitekey: string; action: string; callback: (value: string) => void;
    "expired-callback": () => void; "error-callback": () => void;
  }) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window { turnstile?: Verification }
}

const endpoint = process.env.NEXT_PUBLIC_CHAT_URL;
const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const labels = {
  social: "AI guide", web: "Wikipedia search", portfolio: "From my portfolio", groq: "AI · In Puvinthar’s voice", reading: "Reading list", crossref: "Crossref search",
};

export function PortfolioChat({ firstName, copy }: {
  firstName: string; copy: ReturnType<typeof getStudio>["chat"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const verification = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const controller = useRef<AbortController | null>(null);
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [token, setToken] = useState("");
  const [verificationError, setVerificationError] = useState(false);
  const pending = turns.length > 0 && !turns.at(-1)?.reply && !turns.at(-1)?.error;
  const locked = pending || Boolean(endpoint && !token);

  useEffect(() => {
    const panel = transcript.current;
    if (panel && open) {
      const last = panel.lastElementChild;
      panel.scrollTop = turns.length && last ? panel.scrollTop + last.getBoundingClientRect().top - panel.getBoundingClientRect().top : 0;
    }
  }, [turns, open]);

  useEffect(() => () => {
    controller.current?.abort();
    if (widget.current) window.turnstile?.remove(widget.current);
  }, []);

  function verify() {
    if (!sitekey || !window.turnstile || !verification.current || widget.current) return;
    widget.current = window.turnstile.render(verification.current, {
      sitekey, action: "chat",
      callback(value) { setToken(value); setVerificationError(false); },
      "expired-callback": () => setToken(""),
      "error-callback": () => { setToken(""); setVerificationError(true); },
    });
  }

  function stop() {
    controller.current?.abort();
    controller.current = null;
    setDraft(turns.at(-1)?.question ?? "");
    setTurns(turns.slice(0, -1));
  }

  async function send(value: string) {
    const question = value.trim();
    if (!question || locked || controller.current) return;
    const request = new AbortController();
    controller.current = request;
    setDraft("");
    setTurns([...turns, { question }]);
    const recent = turns.filter(t => t.reply).slice(-2);
    const previous = recent.map(t => t.question);
    const replies = recent.map(t => t.reply?.answer.slice(0, 550));
    const finish = (turn: Turn) => {
      if (controller.current === request) setTurns([...turns, turn]);
    };
    try {
      const res = await fetch(endpoint || "/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, previous, replies, token: token || undefined }),
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(26000)]),
        credentials: "omit", redirect: "error",
      });
      if (res.status === 429) finish({ question, error: "You’ve sent five messages this minute. Give it a minute and try again." });
      else if (res.status === 400) finish({ question, error: "Try a shorter question without repeated characters or multiple links." });
      else if (!res.ok) throw new Error();
      else finish({ question, reply: await res.json() });
    } catch {
      finish({ question, error: "I couldn’t connect. Try again or visit the contact section." });
    } finally {
      if (controller.current === request) controller.current = null;
      if (widget.current) {
        setToken("");
        window.turnstile?.reset(widget.current);
      }
    }
  }

  function jump(url: string) {
    dialog.current?.close();
    const target = document.getElementById(url.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }

  return (
    <>
      <button className={styles.launcher} aria-label={"Ask about " + firstName} aria-haspopup="dialog"
        aria-expanded={open} onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
          if (matchMedia("(pointer: fine)").matches) input.current?.focus();
        }}>
        <svg viewBox="0 0 28 28" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path strokeLinejoin="round" d="M25 13c0 6-5 10-11 10-2 0-3-.2-4.5-.8L3 25l1.5-6C3.5 17 3 15.5 3 13 3 7 8 3 14 3s11 4 11 10Z"/>
          <path strokeLinecap="round" d="M9 13h.2m4.8 0h.2m4.8 0h.2" strokeWidth="2.8"/>
        </svg>
        <span>Ask about me</span>
      </button>
      <dialog className={styles.panel} ref={dialog} aria-label={copy.label} data-lenis-prevent=""
        onClose={() => setOpen(false)} onClick={e => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}>
        <div className={styles.frame}>
          <div className={styles.bar}>
            <span className={styles.mark} aria-hidden="true">PS</span>
            <strong>{copy.label}</strong>
            {turns.length > 0 && <button className={styles.clear} onClick={() => {
              controller.current?.abort();
              controller.current = null;
              setTurns([]);
              setDraft("");
              input.current?.focus();
            }}>Clear</button>}
            <button aria-label="Close chat" className={styles.close} onClick={() => dialog.current?.close()}>
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="m5 5 14 14M19 5 5 19"/>
              </svg>
            </button>
          </div>
          <div className={styles.scroll} ref={transcript} role="log" aria-label="Conversation" aria-live="polite">
            {!turns.length && (
              <>
                <div className={styles.art}>{copy.intro}<em>{firstName}.</em></div>
                <div className={styles.prompts}>
                  {copy.prompts.map(prompt => (
                    <button key={prompt} disabled={locked} onClick={() => send(prompt)}>
                      {prompt}<span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {turns.map(({ question, reply, error }, i) => (
              <div key={i} className={styles.turn}>
                <div className={styles.question}>{question}</div>
                {reply ? (
                  <>
                    <div className={styles.label}>{labels[reply.mode]}</div>
                    <div className={styles.answer}>{reply.answer}</div>
                    <div className={styles.sources}>
                      {reply.sources.map(({ title, url }) => url.startsWith("#") ?
                        <a key={url} href={url} onClick={() => jump(url)}>{title} ↓</a> :
                        url.startsWith("https://") && <a key={url} href={url} target="_blank" rel="noopener noreferrer">{title} ↗</a>)}
                    </div>
                  </>
                ) : error ? (
                  <>
                    {error}
                    <div className={styles.sources}>
                      <button disabled={locked} onClick={() => send(question)}>Retry</button>
                      <a href="#contact" onClick={() => jump("#contact")}>Contact ↓</a>
                    </div>
                  </>
                ) : <div className={styles.label} role="status">Looking that up…</div>}
              </div>
            ))}
          </div>
          {endpoint && <>
            {open && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
              onReady={verify} onError={() => setVerificationError(true)} />}
            <div className={styles.verify} ref={verification} />
            {verificationError && <small role="alert">Verification failed. Reload to try again.</small>}
          </>}
          <form className={styles.form} onSubmit={e => { e.preventDefault(); void send(draft); }}>
            <input ref={input} aria-label="Message" value={draft} onChange={e => setDraft(e.target.value)}
              placeholder={copy.inputHint} autoComplete="off" maxLength={500} />
            {pending ? <button type="button" aria-label="Stop response" onClick={stop}>■</button> :
              <button disabled={!draft.trim() || locked} type="submit" aria-label="Send message">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 21V3M4 11l8-8 8 8"/>
                </svg>
              </button>}
          </form>
          <small className={styles.notice}>{copy.notice}</small>
        </div>
      </dialog>
    </>
  );
}
