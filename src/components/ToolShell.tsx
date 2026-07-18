import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function ToolShell({
  title,
  intro,
  footnote,
  children,
}: {
  title: string;
  intro: string;
  footnote?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:px-8 sm:py-28">
      <Link
        href="/resources"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--color-slate-dark)] hover:text-[color:var(--color-accent)]"
      >
        <ArrowLeft size={16} aria-hidden /> Back to resources
      </Link>

      <Reveal>
        <SectionLabel index="Tool" title="Free UK renting calculator" />
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-4 text-[color:var(--color-slate-dark)]">{intro}</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 rounded-2xl bg-[color:var(--color-background-alt)] p-6 sm:p-8">
        {children}
      </Reveal>

      {footnote && (
        <p className="mt-6 text-sm text-[color:var(--color-slate-dark)]">{footnote}</p>
      )}
    </div>
  );
}
