"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { HERO } from "@/content/homepage";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !bgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.02 },
        { scale: 1.1, duration: 22, ease: "sine.inOut", repeat: -1, yoyo: true }
      );
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-[color:var(--color-background)]">
      <div
        ref={bgRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ willChange: "transform" }}
      >
        <svg
          viewBox="0 0 1200 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="heroWash" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EDE6DA" />
              <stop offset="60%" stopColor="#E3D9C6" />
              <stop offset="100%" stopColor="#D8C9AE" />
            </linearGradient>
            <linearGradient id="archTint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C17A56" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#C17A56" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="1200" height="900" fill="url(#heroWash)" />

          {/* Threshold motif: nested arch/doorway outlines, abstract and illustrative */}
          <path
            d="M760 760V420C760 290 654 184 524 184H676C806 184 912 290 912 420V760"
            fill="none"
            stroke="#C17A56"
            strokeOpacity="0.18"
            strokeWidth="2"
          />
          <path
            d="M810 760V440C810 328 719 237 607 237H717C829 237 920 328 920 440V760"
            fill="none"
            stroke="#8B9A85"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <path
            d="M700 760V400C700 253 819 134 966 134H820C673 134 554 253 554 400V760"
            fill="url(#archTint)"
            stroke="#C17A56"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(237,230,218,0.15) 0%, rgba(237,230,218,0.55) 70%, rgba(237,230,218,0.85) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-32 sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-hairline)]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-slate-dark)]">
          Now registering interest
        </span>
        <h1 className="mt-6 text-5xl font-normal leading-[1.05] tracking-tight text-[color:var(--color-primary)] sm:text-6xl">
          {HERO.headline}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[color:var(--color-slate-dark)] sm:text-xl">
          {HERO.subhead}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#register-interest"
            className="rounded-full bg-[color:var(--color-accent-cta)] px-8 py-3.5 text-sm font-semibold text-[color:var(--color-primary)] transition-transform duration-300 hover:scale-[1.03]"
          >
            Register interest
          </a>
          <a
            href="#the-idea"
            className="rounded-full border border-[color:var(--color-primary)]/25 px-8 py-3.5 text-sm font-semibold text-[color:var(--color-primary)] transition-colors hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)]"
          >
            Read the idea
          </a>
        </div>
      </div>
    </section>
  );
}
