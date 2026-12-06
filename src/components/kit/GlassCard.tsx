import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & { glow?: "purple" | "cyan" | "none" };

export function GlassCard({ className, glow = "none", ...props }: Props) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 transition-[box-shadow,transform] duration-300",
        glow === "purple" && "hover:shadow-glow",
        glow === "cyan" && "hover:shadow-glow-cyan",
        className,
      )}
      {...props}
    />
  );
}
