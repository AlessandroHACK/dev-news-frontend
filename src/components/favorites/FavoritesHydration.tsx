"use client"

import { useEffect } from "react"
import { useFavoritesPosts } from "@/src/store/post-store"

// Lee los favorites de localStorage cuando la app ya está montada en el navegador.
export default function FavoritesHydration() {
  useEffect(() => {
    useFavoritesPosts.persist.rehydrate()
  }, [])

  return null
}
