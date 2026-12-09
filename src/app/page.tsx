import HomeHero from "../components/ui/HomeHero";
import Section from "../components/ui/Section";
import SubTitle from "../components/ui/SubTitle";
import Title from "../components/ui/Title";

// Portada 100% estática: HomeHero usa datos con 'use cache', no necesita <Suspense>.
export default function Home() {
  return (
    <div className="w-full flex flex-col gap-12">
  <Section id="hero" innerClassName="flex flex-col gap-4">
    <Title>Noticias de hoy</Title>
    <HomeHero />
  </Section>

  {/* Ejemplo con fondo de borde a borde */}
  <Section id="desarrollo" className="bg-ink-900 py-12">
    <SubTitle className="text-white">Desarrollo</SubTitle>
  </Section>
</div>
  );
}
