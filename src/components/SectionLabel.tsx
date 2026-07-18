export default function SectionLabel({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-[color:var(--color-slate-dark)] sm:text-base">
      <span className="text-[color:var(--color-accent-ink)]">{index}</span>
      <span className="h-px w-10 bg-[color:var(--color-hairline)]/50" aria-hidden />
      <span>{title}</span>
    </div>
  );
}
