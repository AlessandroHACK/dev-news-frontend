import Image from "next/image"
import Link from "next/link"
import type { IconType } from "react-icons"
import { FiBriefcase, FiCloud, FiCode, FiCpu, FiFileText } from "react-icons/fi"
import { toPlainText } from "@/src/lib/html"
import type { Post } from "@/src/schemas"

// Ícono de cada categoría (por slug de WordPress)
const CATEGORY_ICONS: Record<string, IconType> = {
    desarrollo: FiCode,
    ia: FiCpu,
    industria: FiBriefcase,
    "cloud-devops": FiCloud,
}

interface Props {
    post: Post
}

export default function PostRowCard({ post }: Props) {
    const image = post.featured_image
    const size = image?.sizes.medium ?? image?.sizes.full
    const categorySlug = post.category?.slug ?? "sin-categoria"
    const Icon = CATEGORY_ICONS[categorySlug] ?? FiFileText

    return (
        <article className="overflow-hidden rounded-lg border border-ink-200 border-l-4 border-l-breaking-600 bg-ink-50 transition-colors hover:border-ink-400 hover:border-l-breaking-600">
            <Link href={`/${categorySlug}/${post.slug}`} className="group flex h-28 md:h-32">
                {/* Imagen a la izquierda */}
                <div className="relative w-1/3 shrink-0 bg-ink-300">
                    {image && size && (
                        <Image
                            src={size.url}
                            alt={image.alt}
                            fill
                            sizes="(min-width: 768px) 16vw, 33vw"
                            className="object-cover"
                        />
                    )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 px-4">
                    {/* Categoría: ícono + nombre en rojo */}
                    <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-breaking-600">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                        {post.category?.name ?? "Noticias"}
                    </span>

                    <h3 className="line-clamp-2 text-base leading-snug font-bold text-ink-950 transition-colors group-hover:text-breaking-600">
                        {toPlainText(post.title.rendered)}
                    </h3>
                </div>
            </Link>
        </article>
    )
}
