import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import FaqAccordion from "./FaqAccordion";
import { HOME_FAQS } from "@/content/faq";

export default function HomeFaqSection() {
  return (
    <section className="bg-[color:var(--color-background-alt)] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index="08" title="FAQs" />
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Common questions, answered honestly.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <FaqAccordion items={HOME_FAQS} />
        </Reveal>
      </div>
    </section>
  );
}
