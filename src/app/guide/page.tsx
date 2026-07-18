import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/content/site";

export const metadata: Metadata = {
  title: "Guide",
  description: "Build notes for the L&E Prime Properties showcase site.",
};

const PALETTE = [
  { hex: "#EDE6DA", label: "Background (sand)" },
  { hex: "#2B2A28", label: "Primary (charcoal)" },
  { hex: "#C17A56", label: "Accent (terracotta)" },
  { hex: "#8B9A85", label: "Secondary (sage)" },
  { hex: "#B8935A", label: "Hairline rule (antique gold, dividers only)" },
];

const LIBRARIES = ["next", "tailwindcss", "gsap", "lenis", "lucide-react"];

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
      <span className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-slate)]">
        Site Factory: Site 27
      </span>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        L&amp;E Prime Properties (Concept B)
      </h1>
      <p className="mt-4 text-lg text-[color:var(--color-slate-dark)]">
        A real, pre-acquisition tenant-facing brand site for a UK property
        company, content-gated for a business that hasn&apos;t bought its
        first property yet. This is a paired comparison build: site-26-le-prime-a
        uses identical page structure and content behind a navy &amp; gold
        skin; this site restyles the same brief as an understated,
        charcoal/sand/terracotta boutique-hotel treatment.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">URL</h2>
        <p className="mt-2 text-[color:var(--color-slate-dark)]">{SITE_URL}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Aesthetic</h2>
        <p className="mt-2 text-[color:var(--color-slate-dark)]">
          Understated boutique-hotel: warm sand backgrounds, a single
          terracotta accent used sparingly, a muted sage secondary, and a
          thin antique-gold hairline reserved strictly for section dividers.
          Deliberately restrained rather than escalated, no glow, no
          multi-hue gradients, no vibrant accent cycling.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Advanced technique</h2>
        <p className="mt-2 text-[color:var(--color-slate-dark)]">
          GSAP ScrollTrigger pinned horizontal gallery for &ldquo;What tenants
          get&rdquo;, a slow Ken Burns zoom on the hero (SVG/gradient arch
          motif, not a photo), and scroll-reveal &ldquo;developing
          photograph&rdquo; cards in the Journey section that sharpen from a
          blurred terracotta wash as they enter the viewport.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Palette</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {PALETTE.map((c) => (
            <div
              key={c.hex}
              className="flex items-center gap-2 rounded-full bg-[color:var(--color-background-alt)] py-1.5 pl-1.5 pr-4"
            >
              <span
                className="h-7 w-7 rounded-full border border-black/10"
                style={{ backgroundColor: c.hex }}
                aria-hidden
              />
              <span className="text-xs font-semibold text-[color:var(--color-slate-dark)]">
                {c.hex} <span className="font-normal">, {c.label}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Fonts</h2>
        <p className="mt-2 text-[color:var(--color-slate-dark)]">
          <span className="font-semibold">Instrument Serif</span> (400) for
          headings, <span className="font-semibold">Inter</span>{" "}
          (400/500/600) for body, via{" "}
          <code className="rounded bg-[color:var(--color-background-alt)] px-1.5 py-0.5 text-sm">next/font/google</code>.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Libraries</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {LIBRARIES.map((lib) => (
            <span
              key={lib}
              className="rounded-full bg-[color:var(--color-accent)]/15 px-3 py-1 text-xs font-semibold text-[color:var(--color-primary)]"
            >
              {lib}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Assets</h2>
        <p className="mt-2 text-[color:var(--color-slate-dark)]">
          CSS/SVG abstract gradients, a nested-arch threshold motif, and
          illustrated concept icons only, no stock photography anywhere on
          the site, per the content brief for a real (pre-acquisition)
          company with no confirmed property yet.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Lessons</h2>
        <p className="mt-2 text-[color:var(--color-slate-dark)]">
          Building the sibling of an already-shipped site means the second
          build inherits the first one&apos;s bug fixes for free if you
          actually go read its commit history instead of just its brief:
          site-26 shipped two rounds of fixes to its pinned horizontal
          gallery (reduced-motion users hitting an unreachable overflowing
          row, a missing <code className="rounded bg-[color:var(--color-background-alt)] px-1 py-0.5 text-sm">ScrollTrigger.refresh()</code>{" "}
          after web-font swap, a caption-clipping{" "}
          <code className="rounded bg-[color:var(--color-background-alt)] px-1 py-0.5 text-sm">overflow-hidden</code> scoped
          to the wrong element) that this build could just start from
          fixed. Equally important was knowing what <em>not</em> to
          carry over: site-26&apos;s later &ldquo;vibrant energy&rdquo; hero
          pass (glow-blob background, gradient headline, coral/violet accent
          tokens) was a deliberate escalation for its navy/gold direction and
          would have undercut this site&apos;s understated brief if copied
          reflexively. A pure per-accent opacity-suffix trick
          (<code className="rounded bg-[color:var(--color-background-alt)] px-1 py-0.5 text-sm">{"`${accent}1F`"}</code>) also only
          works with hex accent values, not <code className="rounded bg-[color:var(--color-background-alt)] px-1 py-0.5 text-sm">var()</code> references,
          which the sibling site had quietly gotten wrong.
        </p>
      </section>

      <Link href="/" className="mt-14 inline-block text-lg font-semibold text-[color:var(--color-accent-ink)] hover:underline">
        ← Back to L&amp;E Prime Properties
      </Link>
    </main>
  );
}
