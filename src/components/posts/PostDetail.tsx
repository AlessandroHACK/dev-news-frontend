import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getPostBySlug } from "@/src/lib/wp-api"
import { toPlainText } from "@/src/lib/html"
import PostContent from "./PostContent"
import Title from "@/src/components/ui/Title"
import SubTitle from "@/src/components/ui/SubTitle"
import { IoHeartOutline, IoPersonCircle } from "react-icons/io5"
import { dateFormat } from "@/src/lib"

interface Props {
  params: Promise<{ category: string, postSlug: string }>
}



export default async function PostDetail({ params }: Props) {
  const { category, postSlug } = await params
  const post = await getPostBySlug(category, postSlug)

  // No existe o no pertenece a la categoría de la URL.
  if (!post) notFound()

  const image = post.featured_image
  const size = image?.sizes.large ?? image?.sizes.full

  return (
    <article className="container-page flex flex-col gap-8 pb-16">
      {/* Encabezado */}
      <header className="mx-auto flex w-full  flex-col gap-4 p-4 bg-ink-300/45 border-l-4 border-breaking-600 ">
        {post.category && (

          <Link
            href={`/${post.category.slug}`}
            className="w-fit text-sm font-semibold uppercase tracking-wide px-6 py-1 bg-breaking-600 text-white rounded-xl"
          >
            {post.category.name}
          </Link>
        )}




        <Title className="text-breaking-700 ">{toPlainText(post.title.rendered)}</Title>


        {post.acf.subtitle && (
          <SubTitle>{post.acf.subtitle}</SubTitle>
        )}

        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-wrap items-center gap-1 text-sm text-ink-400">
            {post.acf.external_author && (
              <>
                <IoPersonCircle className="w-8 h-8 text-ink-400" />
                <span className="font-bold">Por:</span>
                <span className="text-black font-bold"> {post.acf.external_author}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <time dateTime={post.date}>{dateFormat(post.date)}</time>
          </div>
          <button className="">
            <IoHeartOutline className="h-8 w-8 text-breaking-500" />
          </button>
        </div>
      </header>

      {/* Imagen destacada: es el LCP, se carga con prioridad y con medidas fijas (sin CLS). */}
      {image && size && (
        <figure className="mx-auto w-full max-w-5xl">
          <Image
            src={size.url}
            alt={image.alt}
            width={size.width}
            height={size.height}
            sizes="(min-width: 1024px) 1024px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="aspect-video w-full rounded-lg object-cover"
          />
        </figure>
      )}

      {/* Cuerpo de la nota */}
      <div className="mx-auto w-full ">
        <PostContent content={post.content.rendered} />
      </div>
    </article>
  )
}
