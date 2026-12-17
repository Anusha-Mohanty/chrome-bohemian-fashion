import { useEffect, useRef } from "react";

export type ScrollMode = "through" | "pin" | "exit";

/** Pure maths so it can be tested: progress (0..1) of an element through the viewport. */
export function scrollProgress(top: number, height: number, vh: number, mode: ScrollMode): number {
  let raw: number;
  if (mode === "through") {
    raw = (vh - top) / (vh + height);
  } else if (mode === "pin") {
    const span = height - vh;
    raw = span <= 0 ? 0 : -top / span;
  } else {
    raw = height <= 0 ? 0 : -top / height;
  }
  return Math.min(1, Math.max(0, raw));
}

/**
 * Writes the element's scroll progress into the CSS variable --p,
 * so animations run in CSS without re-rendering React.
 */
export function useScrollProgress<T extends HTMLElement>(mode: ScrollMode) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const p = scrollProgress(rect.top, rect.height, window.innerHeight, mode);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mode]);

  return ref;
}
