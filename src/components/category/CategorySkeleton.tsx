import Section from "../ui/Section"
import HeroGridSkeleton from "../ui/HeroGridSkeleton"

// Misma estructura que CategoryContent (título + grilla) para evitar saltos de layout.
export default function CategorySkeleton() {
  return (
    <Section innerClassName="flex flex-col gap-4">
      <div className="h-8 w-48 animate-pulse rounded bg-ink-800 md:h-10" />
      <HeroGridSkeleton />
    </Section>
  )
}
