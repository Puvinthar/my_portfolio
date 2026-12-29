"use client";

import { TransitionLink } from "@/components/layout/transition-link";
import { useActiveSectionId } from "@/lib/active-section";
import type { NavItem } from "@/lib/site";

/** Desktop nav list. `aria-current` follows the section in view. */
export function NavLinks({ items }: { items: readonly NavItem[] }) {
  const activeId = useActiveSectionId();

  return (
    <ul className="hidden items-center gap-x-4 lg:gap-x-8 gap-y-1 md:flex noscript:flex noscript:flex-wrap noscript:gap-x-6">
      {items.map((item) => {
        const current = activeId !== undefined && item.href.endsWith(`#${activeId}`);
        return (
          <li key={item.href}>
            <TransitionLink
              href={item.href}
              aria-current={current ? "true" : undefined}
              className="relative text-sm text-fg-muted transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-fg after:transition-transform after:duration-300 hover:text-fg aria-[current=true]:text-fg aria-[current=true]:after:scale-x-100"
            >
              {item.label}
            </TransitionLink>
          </li>
        );
      })}
    </ul>
  );
}
