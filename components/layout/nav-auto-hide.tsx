"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { duration, ease } from "@/lib/motion";

const SHOW_ABOVE_PX = 120;

/**
 * The site <header>. With motion allowed it slides away on scroll down and
 * returns on scroll up. It always stays while the mobile menu is open
 * (`data-menu-open`) or while focus is inside it.
 */
export function NavAutoHide({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const header = headerRef.current;
        if (!header) return;

        let hidden = false;
        const setHidden = (value: boolean) => {
          if (value === hidden) return;
          hidden = value;
          gsap.to(header, {
            yPercent: value ? -100 : 0,
            duration: duration.micro,
            ease: ease.state,
            overwrite: true,
          });
        };

        ScrollTrigger.create({
          start: 0,
          end: "max",
          refreshPriority: -1,
          onUpdate: (self) => {
            const pinnedOpen =
              header.hasAttribute("data-menu-open") ||
              header.contains(document.activeElement);
            if (pinnedOpen || self.scroll() < SHOW_ABOVE_PX) {
              setHidden(false);
              return;
            }
            setHidden(self.direction > 0);
          },
        });

        const onFocusIn = () => setHidden(false);
        header.addEventListener("focusin", onFocusIn);
        return () => header.removeEventListener("focusin", onFocusIn);
      });

      return () => mm.revert();
    },
    { scope: headerRef },
  );

  return (
    <header ref={headerRef} className={className}>
      {children}
    </header>
  );
}
