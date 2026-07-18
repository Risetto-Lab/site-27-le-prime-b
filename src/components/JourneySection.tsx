import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import JourneyPhotoCard from "./JourneyPhotoCard";
import JourneyVideoCard from "./JourneyVideoCard";

export default function JourneySection() {
  return (
    <section id="the-journey" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index="04" title="The journey" />
          <h2 className="mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            We&apos;ll document the real renovation here, as it happens.
          </h2>
          <p className="mt-4 max-w-2xl text-[color:var(--color-slate-dark)]">
            Nothing below is a real photo or video yet, we haven&apos;t bought
            our first property. This is the gallery we&apos;ll fill in as the
            work actually happens.
          </p>
        </Reveal>

        <div className="mt-14">
          <Reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-slate)]">
              Project progress
            </h3>
          </Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <JourneyPhotoCard category="progress" caption="Progress photos: coming as we renovate our first home" />
            </Reveal>
            <Reveal delay={0.05}>
              <JourneyPhotoCard category="progress" caption="Progress photos: coming as we renovate our first home" />
            </Reveal>
            <Reveal delay={0.1}>
              <JourneyPhotoCard category="progress" caption="Progress photos: coming as we renovate our first home" />
            </Reveal>
            <Reveal delay={0.15}>
              <JourneyVideoCard category="progress" caption="Renovation timelapse: coming soon" />
            </Reveal>
          </div>
        </div>

        <div className="mt-14">
          <Reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-slate)]">
              Project completion
            </h3>
          </Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <JourneyPhotoCard category="completion" caption="Completion gallery: coming once the transformation is done" />
            </Reveal>
            <Reveal delay={0.05}>
              <JourneyPhotoCard category="completion" caption="Completion gallery: coming once the transformation is done" />
            </Reveal>
            <Reveal delay={0.1}>
              <JourneyVideoCard category="completion" caption="Take the full tour: video coming soon" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
