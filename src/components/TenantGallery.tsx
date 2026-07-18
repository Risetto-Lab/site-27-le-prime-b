"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { TENANT_OFFER } from "@/content/homepage";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<string, React.ReactNode> = {
  bedroom: (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden>
      <rect x="20" y="55" width="80" height="35" rx="4" fill="var(--color-accent)" opacity="0.18" />
      <rect x="20" y="55" width="80" height="10" rx="3" fill="var(--color-accent)" opacity="0.5" />
      <circle cx="90" cy="40" r="14" fill="var(--color-accent)" opacity="0.35" />
      <path d="M20 90 L20 100 M100 90 L100 100" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  living: (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden>
      <rect x="15" y="60" width="55" height="30" rx="6" fill="var(--color-accent)" opacity="0.2" />
      <rect x="75" y="45" width="30" height="45" rx="6" fill="var(--color-accent)" opacity="0.35" />
      <circle cx="42" cy="45" r="10" fill="var(--color-accent)" opacity="0.5" />
    </svg>
  ),
  workspace: (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden>
      <rect x="20" y="65" width="70" height="6" rx="3" fill="var(--color-accent)" opacity="0.5" />
      <rect x="30" y="40" width="30" height="25" rx="3" fill="var(--color-accent)" opacity="0.3" />
      <line x1="30" y1="71" x2="30" y2="90" stroke="var(--color-accent)" strokeWidth="3" />
      <line x1="80" y1="71" x2="80" y2="90" stroke="var(--color-accent)" strokeWidth="3" />
    </svg>
  ),
  kitchen: (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden>
      <rect x="20" y="50" width="80" height="40" rx="4" fill="var(--color-accent)" opacity="0.18" />
      <circle cx="40" cy="65" r="6" fill="var(--color-accent)" opacity="0.6" />
      <circle cx="60" cy="65" r="6" fill="var(--color-accent)" opacity="0.6" />
      <rect x="75" y="55" width="16" height="20" rx="2" fill="var(--color-accent)" opacity="0.4" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden>
      <path
        d="M60 25c-14 0-25 11-25 25 0 19 25 45 25 45s25-26 25-45c0-14-11-25-25-25z"
        fill="var(--color-accent)"
        opacity="0.28"
      />
      <circle cx="60" cy="50" r="9" fill="var(--color-accent)" opacity="0.6" />
    </svg>
  ),
};

// Hex, not var(), so the opacity-suffix trick below (`${accent}1F`) parses as valid CSS.
const ACCENTS = ["#C17A56", "#8B9A85", "#2B2A28"];

export default function TenantGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current!;
      const scrollAmount = track.scrollWidth - window.innerWidth;
      if (scrollAmount <= 0) return;

      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: -scrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${scrollAmount}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => ctx.revert();
    });

    // Web fonts can swap in after this effect runs and change
    // track.scrollWidth, leaving the pin/scrub distances stale.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, [reduced]);

  return (
    <section
      id="what-tenants-get"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index="03" title="What tenants get" />
          <h2 className="mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            A standard we&apos;re building toward, room by room.
          </h2>
        </Reveal>
      </div>

      {reduced ? (
        <div className="mx-auto mt-12 max-w-6xl px-6 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TENANT_OFFER.map((card, i) => (
              <Card key={card.id} card={card} accent={ACCENTS[i % ACCENTS.length]} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-12 md:overflow-hidden">
          <div className="px-6 sm:px-8 md:mx-auto md:max-w-6xl md:overflow-visible">
            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] md:overflow-visible"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {TENANT_OFFER.map((card, i) => (
                <div key={card.id} className="w-[78vw] shrink-0 sm:w-[340px]" style={{ scrollSnapAlign: "start" }}>
                  <Card card={card} accent={ACCENTS[i % ACCENTS.length]} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Card({
  card,
  accent,
}: {
  card: (typeof TENANT_OFFER)[number];
  accent: string;
}) {
  return (
    <article
      className="h-full rounded-2xl bg-[color:var(--color-background-alt)] p-8 shadow-[0_0_0_1px_rgba(43,42,40,0.06)] transition-all duration-300 hover:-translate-y-1.5"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 16px 40px -12px ${accent}55, 0 0 0 1px ${accent}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 0 0 1px rgba(43,42,40,0.06)`;
      }}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{ background: `${accent}1F` }}
      >
        {ICONS[card.id]}
      </div>
      <h3 className="mt-6 text-xl font-semibold">{card.title}</h3>
      <p className="mt-3 text-[color:var(--color-slate-dark)]">{card.description}</p>
    </article>
  );
}
