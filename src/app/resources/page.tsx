import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import FaqAccordion from "@/components/FaqAccordion";
import { RESOURCES_FAQS } from "@/content/faq";
import { RESOURCE_TOOLS } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free guides and calculators for renting well in the UK: general FAQs about renting from a professional landlord, plus five practical tools.",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionLabel index="Resources" title="Renting, explained plainly" />
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Practical resources for renting well.
        </h1>
        <p className="mt-4 max-w-2xl text-[color:var(--color-slate-dark)]">
          Nothing here is specific to L&amp;E Prime, these are general
          guides and tools for anyone renting in the UK, whoever you end up
          renting from. For longer reading, see our{" "}
          <Link href="/blog" className="underline decoration-[color:var(--color-accent)] underline-offset-4">
            Blog
          </Link>
          .
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-14 text-xl font-semibold">Calculators &amp; tools</h2>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {RESOURCE_TOOLS.map((tool, i) => (
          <Reveal key={tool.slug} delay={0.05 * i}>
            <Link
              href={`/resources/${tool.slug}`}
              className="flex h-full flex-col justify-between rounded-xl border border-[color:var(--color-primary)]/10 p-6 transition-colors hover:border-[color:var(--color-accent)]"
            >
              <div>
                <h3 className="font-semibold">{tool.title}</h3>
                <p className="mt-2 text-sm text-[color:var(--color-slate-dark)]">
                  {tool.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[color:var(--color-accent-ink)]">
                Open tool <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <h2 className="mt-16 text-xl font-semibold">Frequently asked questions</h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-6">
        <FaqAccordion items={RESOURCES_FAQS} />
      </Reveal>
    </div>
  );
}
