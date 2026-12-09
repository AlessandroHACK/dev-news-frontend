import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Post } from "../schemas";
import { toPlainText } from "../lib/html";

// Datos mínimos de un favorito: lo justo para pintar la tarjeta y armar el enlace.
export type FavoritePost = {
    id: number;
    slug: string;
    categorySlug: string;
    title: string;
    image: string | null;
};

interface State {
    favorites: FavoritePost[];
    hydrated: boolean; // true cuando ya se leyó localStorage
    toggleFavorite: (post: Post) => void;
    removeFavorite: (id: number) => void;
    isFavorite: (id: number) => boolean;
}

// Convierte el post completo de WP al formato reducido que se guarda.
function toFavorite(post: Post): FavoritePost {
    const sizes = post.featured_image?.sizes;

    return {
        id: post.id,
        slug: post.slug,
        categorySlug: post.category?.slug ?? "sin-categoria",
        title: toPlainText(post.title.rendered),
        image: sizes?.medium?.url ?? sizes?.full.url ?? null,
    };
}

export const useFavoritesPosts = create<State>()(
    persist(
        (set, get) => ({
            favorites: [],
            hydrated: false,

            // Agrega el post si no está; si ya está, lo quita.
            toggleFavorite: (post) => {
                const { favorites } = get();
                const exists = favorites.some((item) => item.id === post.id);
                const updatedFavorites = exists
                        ? favorites.filter((item) => item.id !== post.id)
                        : [toFavorite(post), ...favorites];

                set({favorites: updatedFavorites});
            },

            removeFavorite: (id) => {
                const { favorites } = get();
                const updatedFavorites = favorites.filter((item) => item.id !== id)
                set({ favorites: updatedFavorites });
            },

            isFavorite: (id) => get().favorites.some((item) => item.id === id),
        }),
        {
            name: "favorites-posts",
            version: 1,

            // Solo se guarda la lista en localStorage (no "hydrated" ni las funciones).
            partialize: (state) => ({ favorites: state.favorites }),

            // Convierte favoritos guardados con la versión anterior (post completo) al formato nuevo.
            migrate: (persisted, version) => {
                if (version === 0) {
                    try {
                        const old = (persisted as { favorites?: Post[] }).favorites ?? [];
                        return { favorites: old.map(toFavorite) };
                    } catch {
                        return { favorites: [] };
                    }
                }
                return persisted as { favorites: FavoritePost[] };
            },

            // No leer localStorage al crear el store: se hace en FavoritesHydration (evita errores de hidratación).
            skipHydration: true,

            // Marca el store como listo al terminar de leer localStorage.
            onRehydrateStorage: () => () => {
                useFavoritesPosts.setState({ hydrated: true });
            },
        }
    )
);
