import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function ProseSection({
  id,
  index,
  label,
  paragraphs,
  alt = false,
}: {
  id?: string;
  index: string;
  label: string;
  paragraphs: string[];
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-28 ${alt ? "bg-[color:var(--color-background-alt)]" : ""}`}
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index={index} title={label} />
        </Reveal>
        <div className="mt-6 space-y-5">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-lg leading-relaxed text-[color:var(--color-slate-dark)]">
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
