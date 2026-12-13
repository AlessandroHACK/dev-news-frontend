import type { Metadata } from "next"
import { getTags } from "@/src/lib/wp-api"
import Section from "@/src/components/ui/Section"
import SubTitle from "@/src/components/ui/SubTitle"
import Title from "@/src/components/ui/Title"
import TagList from "@/src/components/tags/TagList"

export const metadata: Metadata = {
  title: "Temas del momento",
  description: "Los temas más populares de Dev News.",
}

// Página estática: getTags usa 'use cache', no necesita <Suspense>.
export default async function TagsPage() {
  const tags = await getTags()

  return (
    <Section innerClassName="flex flex-col gap-4">
      <Title>Temas del momento</Title>
      <SubTitle>Temas más populares</SubTitle>
      {tags.length > 0
        ? <TagList tags={tags} className="mt-8 gap-4" />
        : <p className="text-2xl text-ink-500">No hay etiquetas</p>}
    </Section>
  )
}
