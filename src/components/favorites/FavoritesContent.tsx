'use client'

import Image from "next/image"
import Link from "next/link"
import { IoHeartOutline, IoTrashOutline } from "react-icons/io5"
import { useFavoritesPosts } from "@/src/store/post-store"
import FavoritesSkeleton from "./FavoritesSkeleton"

// Solo la lista: el Section y el Title los pinta la página
export default function FavoritesContent() {
  const favorites = useFavoritesPosts(state => state.favorites)
  const hydrated = useFavoritesPosts(state => state.hydrated)
  const removeFavorite = useFavoritesPosts(state => state.removeFavorite)

  // Esperar a leer localStorage antes de decidir qué pintar
  if (!hydrated) return <FavoritesSkeleton />

  if (favorites.length === 0) {
    return (
      <div className="  md:max-w-3xl">
        <p className="text-4xl text-gray-600">No hay notas guardadas</p>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col gap-3 md:max-w-3xl">
      <p className="text-sm font-semibold text-ink-500">
        {favorites.length} {favorites.length === 1 ? "nota guardada" : "notas guardadas"}
      </p>

      <ul className="flex flex-col gap-3">
        {favorites.map(post => (
          <li
            key={post.id}
            className="group flex items-center gap-4 rounded-lg border border-ink-200 bg-ink-50 p-3 transition-colors "
          >
            {/* Toda la fila (menos el botón) lleva a la nota */}
            <Link href={`/${post.categorySlug}/${post.slug}`} className="flex min-w-0 flex-1 items-center gap-4">
              {/* Miniatura: caja fija con relative para el fill */}
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-md bg-ink-300">
                {post.image && (
                  <Image src={post.image} alt="" fill sizes="112px" className="object-cover" />
                )}
              </div>

              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-breaking-600">
                  {post.categorySlug.replace("-", " ")}
                </span>
                <h3 className="line-clamp-2 font-semibold text-ink-900 transition-colors group-hover:text-breaking-600">
                  {post.title}
                </h3>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => removeFavorite(post.id)}
              aria-label={`Quitar "${post.title}" de favoritos`}
              className="shrink-0 rounded-full p-2 text-ink-400 transition-colors hover:bg-breaking-50 hover:text-breaking-600 focus-visible:outline-2 focus-visible:outline-breaking-600"
            >
              <IoTrashOutline aria-hidden="true" className="h-5 w-5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
