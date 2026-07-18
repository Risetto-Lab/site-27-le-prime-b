import { CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import JourneyVideoCard from "./JourneyVideoCard";
import { FOUNDER_STATEMENT, COMMITMENTS } from "@/content/site";

// Hex, not var(), so the opacity-suffix trick below (`${accent}22`) parses as valid CSS.
const ACCENTS = ["#C17A56", "#8B9A85", "#2B2A28"];

export default function PromiseSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index="07" title="Our promise to tenants" />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            {/* CSS border-image ignores border-radius and cuts a straight edge
                across a rounded box; use an absolutely positioned strip inside
                an overflow-hidden container instead so it clips to the curve. */}
            <blockquote className="relative overflow-hidden rounded-2xl bg-[color:var(--color-background-alt)] p-8 pl-10">
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-1.5"
                style={{
                  background:
                    "linear-gradient(180deg, var(--color-accent), var(--color-secondary))",
                }}
              />
              <p className="text-xl leading-relaxed text-[color:var(--color-primary)]">
                &ldquo;{FOUNDER_STATEMENT.quote}&rdquo;
              </p>
              <footer className="mt-5 text-sm font-semibold text-[color:var(--color-slate-dark)]">
                {FOUNDER_STATEMENT.attribution}
              </footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.1}>
            <JourneyVideoCard
              category="founder-intro"
              caption="A short intro from us: coming soon"
            />
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {COMMITMENTS.map((item, i) => {
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[color:var(--color-primary)]/10 p-5 transition-shadow duration-300 hover:shadow-[0_10px_30px_-14px_var(--tw-shadow-color)]"
                  style={{ "--tw-shadow-color": accent } as React.CSSProperties}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                    style={{ background: `${accent}22` }}
                  >
                    <CheckCircle2 size={16} style={{ color: accent }} aria-hidden />
                  </span>
                  <span className="text-[color:var(--color-primary)]">{item}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center"
                style={{ borderColor: `${ACCENTS[n % ACCENTS.length]}55` }}
              >
                <p className="text-sm text-[color:var(--color-slate-dark)]">
                  Tenant stories: coming soon. We&apos;ll share real feedback
                  here once we&apos;ve welcomed our first residents.
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
