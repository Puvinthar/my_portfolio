// One passive pointermove listener for the whole page. Every pointer-driven
// effect (background, cursor, hero glow, spotlight, chips, magnetic button)
// subscribes here instead of adding its own listener.

type PointerListener = (x: number, y: number) => void;

const listeners = new Set<PointerListener>();

function onPointerMove(event: PointerEvent) {
  if (event.pointerType === "touch") return;
  listeners.forEach((listener) => listener(event.clientX, event.clientY));
}

export function subscribePointer(listener: PointerListener): () => void {
  if (listeners.size === 0) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("pointermove", onPointerMove);
    }
  };
}
