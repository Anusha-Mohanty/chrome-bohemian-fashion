import { useEffect, useRef, type CSSProperties } from "react";

const DEPTH_LAYERS = 9;

/**
 * Giant extruded chrome word. Tilts with the pointer (--mx / --my) and
 * tips backwards as the hero scrolls away (--p from the parent section).
 */
export function HeroTitle3D({ text, label }: { text: string; label: string }) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h1 ref={ref} aria-label={label} className="title-3d font-display uppercase">
      <span className="title-3d-tilt" aria-hidden="true">
        <span className="title-3d-sway">
          {Array.from(text).map((char, i) => (
            <span
              key={i}
              className="title-3d-letter"
              style={{ "--i": i } as CSSProperties}
            >
              {Array.from({ length: DEPTH_LAYERS }, (_, d) => (
                <span
                  key={d}
                  className="title-3d-depth"
                  style={{ "--d": DEPTH_LAYERS - d } as CSSProperties}
                >
                  {char}
                </span>
              ))}
              <span className="title-3d-face text-chrome">{char}</span>
            </span>
          ))}
        </span>
      </span>
    </h1>
  );
}
