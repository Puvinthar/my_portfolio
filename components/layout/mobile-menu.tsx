"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { TransitionLink } from "@/components/layout/transition-link";
import { useLenisRef } from "@/components/providers/smooth-scroll-provider";
import { useActiveSectionId } from "@/lib/active-section";
import type { NavItem } from "@/lib/site";

const DESKTOP_QUERY = "(min-width: 48rem)";

export function MobileMenu({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const panelId = useId();
  const activeId = useActiveSectionId();

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const lenis = lenisRef.current;
    const header = rootRef.current?.closest("header");
    lenis?.stop();
    root.style.overflow = "hidden";
    header?.setAttribute("data-menu-open", "");

    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current || !buttonRef.current) return;

      const focusable = [
        buttonRef.current,
        ...panelRef.current.querySelectorAll<HTMLAnchorElement>("a"),
      ];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        close(false);
      }
    };

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = () => {
      if (desktopQuery.matches) close(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktopQuery.addEventListener("change", onDesktop);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktopQuery.removeEventListener("change", onDesktop);
      root.style.overflow = previousOverflow;
      header?.removeAttribute("data-menu-open");
      lenis?.start();
    };
  }, [open, close, lenisRef]);

  return (
    <div ref={rootRef} className="md:hidden noscript:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="relative -mr-2 flex size-11 items-center justify-center rounded-md text-fg"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span
          aria-hidden="true"
          className={`absolute h-px w-5 bg-current transition-[translate,rotate] duration-300 ease-out ${
            open ? "translate-y-0 rotate-45" : "-translate-y-1"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute h-px w-5 bg-current transition-[translate,rotate] duration-300 ease-out ${
            open ? "translate-y-0 -rotate-45" : "translate-y-1"
          }`}
        />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        inert={!open}
        // Visibility flips instantly on open (so the first link can take focus)
        // and only transitions on close, keeping the panel visible while it fades.
        className={`absolute inset-x-0 top-full h-[calc(100svh-var(--space-nav))] border-t border-border bg-bg px-gutter pt-8 duration-300 ease-out ${
          open
            ? "visible translate-y-0 opacity-100 transition-[opacity,translate]"
            : "invisible -translate-y-2 opacity-0 transition-[opacity,translate,visibility]"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <TransitionLink
                href={item.href}
                onClick={() => close(false)}
                aria-current={
                  activeId !== undefined && item.href.endsWith(`#${activeId}`) ? "true" : undefined
                }
                className="block rounded-md py-3 font-display text-2xl font-medium tracking-tight text-fg-muted aria-[current=true]:text-fg"
              >
                {item.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
