import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "outline" };

export function GlowButton({ className, variant = "primary", ...props }: Props) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
        variant === "primary"
          ? "clip-cut rounded-none bg-linear-to-r from-primary to-glow-purple/70 px-8 text-primary-foreground hover:brightness-125"
          : "glass text-foreground hover:shadow-glow-cyan",
        className,
      )}
      {...props}
    />
  );
}
