"use client";

import { setActiveSection } from "@/lib/active-section";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { sections } from "@/lib/site";

/**
 * Publishes the homepage section in view to the active-section store. Render
 * it last on the page so its triggers are created after every pin.
 */
export function SectionTracker() {
  useGSAP(() => {
    sections.forEach(({ id }, index) => {
      const element = document.getElementById(id);
      if (!element) return;

      ScrollTrigger.create({
        trigger: element,
        start: "top center",
        end: "bottom center",
        // Refresh after the pins inside each section, so `end` includes their spacing.
        refreshPriority: -1,
        onToggle: (self) => {
          if (self.isActive) setActiveSection(index);
        },
      });
    });

    return () => setActiveSection(-1);
  });

  return null;
}
