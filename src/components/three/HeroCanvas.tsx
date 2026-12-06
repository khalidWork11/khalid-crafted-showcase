import { lazy, Suspense, useEffect, useRef, useState } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

/** Static glow shown during SSR, while the 3D chunk loads, and on reduced-motion / low-power devices. */
function Fallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
    </div>
  );
}

function canRender3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (cores < 4) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    setEnabled(canRender3D());
    const el = ref.current;
    if (!el) return;
    // Stop rendering when the hero scrolls away or the tab is hidden to save GPU.
    let visible = true;
    const update = () => setActive(visible && document.visibilityState === "visible");
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      <Fallback />
      {enabled && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-in fade-in duration-1000">
            <HeroScene active={active} />
          </div>
        </Suspense>
      )}
    </div>
  );
}
