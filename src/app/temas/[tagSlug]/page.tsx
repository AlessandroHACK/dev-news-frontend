import type { Metadata } from "next"
import { Suspense } from "react"
import TagContent from "@/src/components/tags/TagContent"
import TagSkeleton from "@/src/components/tags/TagSkeleton"
import { getTagBySlug } from "@/src/lib/wp-api"
import { toPlainText } from "@/src/lib/html"

interface Props {
  params: Promise<{ tagSlug: string }>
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
