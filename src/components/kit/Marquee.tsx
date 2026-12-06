import { cn } from "@/lib/utils";

type Props = { items: string[]; reverse?: boolean; label: string };

/** Infinite CSS marquee; pauses on hover/focus and is static under reduced motion. */
export function Marquee({ items, reverse = false, label }: Props) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <li key={s} className="glass rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition hover:scale-110 hover:shadow-glow-cyan">
          {s}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative flex overflow-hidden mask-x-from-85% mask-x-to-100%" role="region" aria-label={label}>
      <div className={cn("flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none", reverse && "[animation-direction:reverse]")}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
