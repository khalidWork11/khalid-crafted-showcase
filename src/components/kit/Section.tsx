import type { ReactNode } from "react";
import { SectionHeading } from "./SectionHeading";

type Props = { id: string; eyebrow: string; title: string; children: ReactNode };

export function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={eyebrow} title={title} id={`${id}-title`} />
        {children}
      </div>
    </section>
  );
}
