import { useRef, type AnchorHTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { useFinePointer } from "@/hooks/use-fine-pointer";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "outline" };

export function GlowButton({ className, variant = "primary", ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const fine = useFinePointer();
  // Magnetic pull toward the cursor; only on precise pointers, keyboard focus is unaffected.
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!fine || !el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <a
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,box-shadow,filter] duration-200 ease-out",
        variant === "primary"
          ? "clip-cut rounded-none bg-linear-to-r from-primary to-glow-purple/70 px-8 text-primary-foreground hover:brightness-125"
          : "glass text-foreground hover:shadow-glow-cyan",
        className,
      )}
      {...props}
    />
  );
}
