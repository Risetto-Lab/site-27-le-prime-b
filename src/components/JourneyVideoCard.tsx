"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type JourneyVideoCategory = "progress" | "completion" | "founder-intro";

export default function JourneyVideoCard({
  category,
  videoSrc,
  poster,
  caption,
}: {
  category: JourneyVideoCategory;
  videoSrc?: string;
  poster?: string;
  caption: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (videoSrc) return;
    if (reduced) {
      setRevealed(true);
      return;
    }
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reduced, videoSrc]);

  if (videoSrc) {
    return (
      <figure>
        <video controls poster={poster} className="h-56 w-full rounded-2xl object-cover">
          <source src={videoSrc} />
          <track kind="captions" />
        </video>
        <figcaption className="mt-3 text-sm text-[color:var(--color-slate-dark)]">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure ref={ref} data-category={category}>
      <div
        className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl transition-all duration-1000 ease-out"
        style={{
          background:
            "radial-gradient(120% 100% at 70% 30%, rgba(193,122,86,0.45), rgba(193,122,86,0.1) 60%, rgba(43,42,40,0.15))",
          filter: revealed ? "blur(2px)" : "blur(14px)",
          transform: revealed ? "scale(1)" : "scale(1.06)",
        }}
        aria-hidden
      >
        {/* Static, non-interactive play glyph, not a real control */}
        <span
          className="pointer-events-none flex h-14 w-14 items-center justify-center rounded-full"
          style={{ background: "rgba(43,42,40,0.55)" }}
          aria-hidden
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--color-background)">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>
      <figcaption className="mt-3 text-sm italic text-[color:var(--color-slate-dark)]">
        {caption}
      </figcaption>
    </figure>
  );
}
