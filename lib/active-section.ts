import { useSyncExternalStore } from "react";
import { sections } from "@/lib/site";

// Index into `sections` of the homepage section in view, or -1 off the homepage.
// Written by <SectionTracker>, read by the nav, the counter and the background.

type Listener = () => void;

let activeIndex = -1;
const listeners = new Set<Listener>();

export function setActiveSection(index: number) {
  if (index === activeIndex) return;
  activeIndex = index;
  listeners.forEach((listener) => listener());
}

export function getActiveSection(): number {
  return activeIndex;
}

export function subscribeActiveSection(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useActiveSection(): number {
  return useSyncExternalStore(subscribeActiveSection, getActiveSection, () => -1);
}

export function useActiveSectionId(): string | undefined {
  return sections[useActiveSection()]?.id;
}
