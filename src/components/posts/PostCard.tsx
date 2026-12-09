import { Post } from "@/src/schemas"
import Image from "next/image";
import Link from "next/link";

interface Props {
    post: Post
    className?: string

}

export default function PostCard({ post, className = "" }: Props) {
    const image = post.featured_image;
    const size = image?.sizes.full

    return (
        <article className={`relative h-64 overflow-hidden rounded-lg bg-ink-800 md:h-auto ${className}`}>
            <Link href={`/${post.category?.slug ?? "sin-categoria"}/${post.slug}`} className="block h-full">
                {image && size && (
                    <Image
                        src={size.url}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 768px) 25vw, 100vw"
                        className="object-cover"
                    />
                )}

                <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 via-ink-950/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4">
                    {/* WordPress manda el título como HTML (con entidades como &#8217;). */}
                    <h2
                        className={`font-bold text-ink-50 hover:text-breaking-400  text-lg`}
                        dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                    />

                </div>
            </Link>

        </article>
    )
}
