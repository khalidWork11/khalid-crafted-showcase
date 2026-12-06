import { useEffect, useRef } from "react";
import { useFinePointer } from "@/hooks/use-fine-pointer";

/** Soft glow trailing the mouse. Rendered only on precise, hovering pointers. */
export function CursorGlow() {
  const fine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fine) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (ref.current) ref.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [fine]);
  if (!fine) return null;
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />;
}
