import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { ABOUT } from "@/content/homepage";

export default function AboutSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index="10" title={ABOUT.label} />
          <p className="mt-6 text-lg leading-relaxed text-[color:var(--color-slate-dark)]">
            {ABOUT.paragraph}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
