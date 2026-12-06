import { useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { useFinePointer } from "@/hooks/use-fine-pointer";

type Props = HTMLAttributes<HTMLDivElement> & { glow?: "purple" | "cyan" | "none"; tilt?: boolean };

export function GlassCard({ className, glow = "none", tilt = false, onPointerMove, onPointerLeave, style, ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const active = tilt && fine;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!active || !el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateZ(0)`;
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={style}
      className={cn(
        "glass rounded-2xl p-6 transition-[box-shadow,transform] duration-300 ease-out will-change-transform",
        glow === "purple" && "hover:shadow-glow",
        glow === "cyan" && "hover:shadow-glow-cyan",
        className,
      )}
      {...props}
    />
  );
}
