import { Clock } from "lucide-react";

export function ComingSoon({ label = "Coming soon" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground">
      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}
