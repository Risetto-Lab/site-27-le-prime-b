import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { JOURNAL_ENTRIES, JOURNAL_EMPTY_STATE } from "@/content/journal";

export const metadata: Metadata = {
  title: "Build Diary",
  description:
    "A short, dated log of L&E Prime Properties' real progress: no marketing, just a record.",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionLabel index="Journal" title="Build diary" />
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Real progress, recorded as it happens.
        </h1>
        <p className="mt-4 text-[color:var(--color-slate-dark)]">
          This is different from our blog: the Journal is a factual log of
          company milestones, not evergreen advice.
        </p>
      </Reveal>

      <ol className="mt-12 space-y-8 border-l border-[color:var(--color-primary)]/15 pl-6">
        {JOURNAL_ENTRIES.map((entry) => (
          <li key={entry.date}>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent-ink)]">
                {entry.date}
              </p>
              <h2 className="mt-2 text-xl font-semibold">{entry.title}</h2>
              <p className="mt-2 text-[color:var(--color-slate-dark)]">
                {entry.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal delay={0.1}>
        <p className="mt-14 rounded-xl border border-dashed border-[color:var(--color-slate)]/40 p-6 text-sm text-[color:var(--color-slate-dark)]">
          {JOURNAL_EMPTY_STATE}
        </p>
      </Reveal>
    </div>
  );
}
