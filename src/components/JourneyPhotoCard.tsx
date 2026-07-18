"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type JourneyCategory = "progress" | "completion";

export default function JourneyPhotoCard({
  category,
  image,
  caption,
}: {
  category: JourneyCategory;
  image?: string;
  caption: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (image) return; // real image doesn't need the reveal effect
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
  }, [reduced, image]);

  if (image) {
    return (
      <figure>
        <div className="overflow-hidden rounded-2xl">
          <Image
            src={image}
            alt={caption}
            width={640}
            height={480}
            className="h-56 w-full object-cover"
          />
        </div>
        <figcaption className="mt-3 text-sm text-[color:var(--color-slate-dark)]">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure ref={ref} data-category={category}>
      <div
        className="relative h-56 w-full overflow-hidden rounded-2xl transition-all duration-1000 ease-out"
        style={{
          background:
            "radial-gradient(120% 100% at 30% 20%, rgba(193,122,86,0.5), rgba(193,122,86,0.12) 60%, rgba(43,42,40,0.12))",
          filter: revealed ? "blur(2px)" : "blur(14px)",
          transform: revealed ? "scale(1)" : "scale(1.06)",
        }}
        aria-hidden
      />
      <figcaption className="mt-3 text-sm italic text-[color:var(--color-slate-dark)]">
        {caption}
      </figcaption>
    </figure>
  );
}
