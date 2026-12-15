import Image from "next/image";
import type { Post, Posts } from "@/src/schemas";
import Link from "next/link";

// Posición de cada post en la grilla (el primero es el principal).
export const SLOTS = [
  "md:col-span-2 md:row-span-3 md:col-start-2 md:row-start-1",
  "md:row-span-2 md:col-start-1 md:row-start-1",
  "md:row-span-2 md:col-start-1 md:row-start-3",
  "md:row-span-4 md:col-start-4 md:row-start-1",
  "md:col-start-2 md:row-start-4",
  "md:col-start-3 md:row-start-4",
];

interface Props  {
  posts: Posts;
};

export default function HeroGrid({ posts }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 md:h-160 md:grid-cols-4 md:grid-rows-4">
      {posts.slice(0, SLOTS.length).map((post, index) => (
        <HeroCard
          key={post.id}
          post={post}
          isMain={index === 0}
          className={SLOTS[index]}
        />
      ))}
    </div>
  );
}

type HeroCardProps = {
  post: Post;
  isMain: boolean;
  className: string;
};

function HeroCard({ post, isMain, className }: HeroCardProps) {
  const image = post.featured_image;
  // Principal usa la imagen grande; las demás una mediana.
  const size = isMain
    ? (image?.sizes.large ?? image?.sizes.full)
    : (image?.sizes.medium ?? image?.sizes.full);

  return (
    <article
      className={`relative h-64 overflow-hidden rounded-lg bg-ink-800 md:h-auto  ${className}`}
    >
     {/* prefetch completo: las notas del hero son las más clicadas; la nota llega lista antes del clic. */}
     <Link href={`/${post.category?.slug ?? "sin-categoria"}/${post.slug}`} prefetch={true}>
      {image && size && (
        <Image
          src={size.url}
          alt={image.alt}
          fill
          sizes={isMain ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
          className="object-cover"
          preload={isMain}
          fetchPriority={isMain ? "high" : "auto"}
        />
      )}

      {/* Degradado para que el texto se lea sobre la imagen. */}
      <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 via-ink-950/50 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4">
        {/* WordPress manda el título como HTML (con entidades como &#8217;). */}
        <h2
          className={`font-bold text-ink-50 hover:text-breaking-400  ${isMain ? "text-3xl" : "text-lg"}`}
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        {isMain && post.acf.subtitle && (
          <p className="text-ink-200">{post.acf.subtitle}</p>
        )}
      </div>
     </Link>
    </article>
  );
}
