type Props = { eyebrow: string; title: string; id?: string };

export function SectionHeading({ eyebrow, title, id }: Props) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
      <div className="mt-4 h-px w-24 bg-linear-to-r from-primary to-accent" />
    </div>
  );
}
