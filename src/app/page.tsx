import DevelopmentSection from "@/src/components/home/DevelopmentSection";
import HomeHero from "@/src/components/home/HomeHero";
import Section from "@/src/components/ui/Section";
import Title from "@/src/components/ui/Title";
import SectionHeader from "@/src/components/ui/SectionHeader";
import IaSection from "@/src/components/home/IaSection";
import IndustrySection from "../components/home/IndustrySection";
import CloudDevopsSection from "@/src/components/home/CloudDevopsSection";

// Portada 100% estática: HomeHero usa datos con 'use cache', no necesita <Suspense>.
export default function Home() {
  return (
    <div className="w-full flex flex-col gap-12">
      <Section id="hero" innerClassName="flex flex-col gap-4">
        <Title>Noticias de hoy</Title>
        <HomeHero />
      </Section>


      <Section id="desarrollo" className="bg-ink-900 py-12">
        <SectionHeader subtitle="Desarrollo" path="desarrollo" className="text-ink-50 hover:text-breaking-400" />

        <DevelopmentSection />
      </Section>

      <Section id="ia">
        <SectionHeader subtitle="ia" path="ia" className="text-breaking-600 hover:text-breaking-700" />
        <IaSection />
      </Section>

      <Section id="industria" className="bg-blue-950 py-12" >
          <SectionHeader subtitle="industria" path="industria" className="text-ink-50 hover:text-breaking-400" />
          <IndustrySection/>
      </Section>

      <Section id="dev-ops" className="">
        <SectionHeader subtitle="cloud & devops" path="cloud-devops" className="text-breaking-600 hover:text-breaking-700" />
        <CloudDevopsSection/>
      </Section>
    </div>
  );
}
