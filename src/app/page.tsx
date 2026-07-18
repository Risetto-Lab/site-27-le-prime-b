import Hero from "@/components/Hero";
import ProseSection from "@/components/ProseSection";
import TenantGallery from "@/components/TenantGallery";
import JourneySection from "@/components/JourneySection";
import CompareTable from "@/components/CompareTable";
import PromiseSection from "@/components/PromiseSection";
import HomeFaqSection from "@/components/HomeFaqSection";
import RegisterInterestForm from "@/components/RegisterInterestForm";
import AboutSection from "@/components/AboutSection";
import { IDEA, WHO_ITS_FOR } from "@/content/homepage";

export default function Home() {
  return (
    <>
      <Hero />
      <ProseSection
        id="the-idea"
        index="02"
        label={IDEA.label}
        paragraphs={IDEA.paragraphs}
      />
      <TenantGallery />
      <JourneySection />
      <CompareTable />
      <ProseSection
        id="who-its-for"
        index="06"
        label={WHO_ITS_FOR.label}
        paragraphs={WHO_ITS_FOR.paragraphs}
        alt
      />
      <PromiseSection />
      <HomeFaqSection />
      <RegisterInterestForm />
      <AboutSection />
    </>
  );
}
