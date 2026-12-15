import type { Metadata } from "next"
import { Suspense } from "react"
import PostDetail from "@/src/components/posts/PostDetail"
import PostDetailSkeleton from "@/src/components/posts/PostDetailSkeleton"
import { getLatestPosts, getPostBySlug } from "@/src/lib/wp-api"
import { toPlainText } from "@/src/lib/html"

interface Props {
  params: Promise<{ category: string, postSlug: string }>
}

// Genera en el build las notas más recientes; el resto se genera en su primera visita.
export async function generateStaticParams() {
  const posts = await getLatestPosts(20);
  return posts.filter(post => post.category).map(post => ({
    category: post.category!.slug,
    postSlug: post.slug
  }));
}

// Título y descripción para SEO y redes sociales.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, postSlug } = await params
  const post = await getPostBySlug(category, postSlug)
  if (!post) return {}

  const title = toPlainText(post.title.rendered)
  const description = post.acf.subtitle || toPlainText(post.excerpt.rendered)
  const image = post.featured_image?.sizes.large ?? post.featured_image?.sizes.full

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.date,
      images: image ? [{ url: image.url, width: image.width, height: image.height }] : [],
    },
  }
}

export default function PostPage({ params }: Props) {
  return (
    // El shell (contenedor + skeleton) es estático; el post se lee dentro de Suspense.
    <Suspense fallback={<PostDetailSkeleton />}>
      <PostDetail params={params} />
    </Suspense>
  )
}
