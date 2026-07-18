"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[color:var(--color-primary)]/10 rounded-2xl border border-[color:var(--color-primary)]/10">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <div
            key={item.question}
            className="transition-colors duration-300"
            style={{
              background: isOpen
                ? "color-mix(in srgb, var(--color-accent) 8%, transparent)"
                : "transparent",
            }}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              >
                <span className="font-semibold text-[color:var(--color-primary)]">
                  {item.question}
                </span>
                <ChevronDown
                  size={20}
                  aria-hidden
                  className={`shrink-0 text-[color:var(--color-accent)] transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5"
            >
              <p className="text-[color:var(--color-slate-dark)]">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
