'use client'
import { Post } from '@/src/schemas'
import { useFavoritesPosts } from '@/src/store/post-store'
import { IoHeart, IoHeartOutline } from 'react-icons/io5'

interface Props {
    post: Post
}
export default function AddToFavorites({ post }: Props) {
    const toggleFavorite = useFavoritesPosts(state => state.toggleFavorite);

    const isFavorite = useFavoritesPosts(state => state.isFavorite(post.id));
    const hydrated = useFavoritesPosts((state) => state.hydrated);
    const active = hydrated && isFavorite

    const Icon = active ? IoHeart : IoHeartOutline;


    return (
        <button
            type="button"
            onClick={() => toggleFavorite(post)}
            disabled={!hydrated}
            aria-label={active ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            className="cursor-pointer disabled:cursor-default"
        >
            <Icon className="h-8 w-8 text-breaking-500" />
        </button>
    )
}
