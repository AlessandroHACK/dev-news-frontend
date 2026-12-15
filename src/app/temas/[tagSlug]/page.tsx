import type { Metadata } from "next"
import { Suspense } from "react"
import TagContent from "@/src/components/tags/TagContent"
import TagSkeleton from "@/src/components/tags/TagSkeleton"
import { getTagBySlug, getTags } from "@/src/lib/wp-api"
import { toPlainText } from "@/src/lib/html"

interface Props {
  params: Promise<{ tagSlug: string }>
}

// Genera en el build los tags más usados; el resto se genera en su primera visita.
export async function generateStaticParams() {
  const tags = await getTags(20)
  return tags.map(tag => ({ tagSlug: tag.slug }))
}

// Título y descripción para SEO.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tagSlug } = await params
  const tag = await getTagBySlug(tagSlug)
  if (!tag) return {}

  const name = toPlainText(tag.name)
  return {
    title: `Notas de ${name}`,
    description: tag.description || `Las últimas notas sobre ${name}.`,
  }
}

export default function TagPage({ params }: Props) {
  return (
    // El shell (skeleton) es estático; el tag se lee dentro de Suspense.
    <Suspense fallback={<TagSkeleton />}>
      <TagContent params={params} />
    </Suspense>
  )
}
