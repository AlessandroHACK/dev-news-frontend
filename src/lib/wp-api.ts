import 'server-only'
import { CategoriesSchema, PostSchema, PostsSchema, SitemapPostsSchema, TagsSchema } from '../schemas';
import { cacheLife, cacheTag } from 'next/cache';


const reqUrl = process.env.WP_API_URL
// Posts destacados (fijados en WP).
export async function getFeaturedPosts(perPage = 6) {
    'use cache'
    cacheLife('minutes');
    cacheTag('posts');

    const res = await fetch(`${reqUrl}/posts?sticky=true&per_page=${perPage}`);

    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    };
    const json = await res.json();
    const posts = PostsSchema.parse(json);
    return posts;
}

// Busca una categoría por slug; null si no existe
export async function getCategoryBySlug(slug: string) {
    'use cache'
    cacheLife('days');
    cacheTag('categories', `category-${slug}`);

    const res = await fetch(`${reqUrl}/categories?slug=${encodeURIComponent(slug)}`);

    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    };
    const json = await res.json();

    // WP devuelve un arreglo, se toma la primera coincidencia
    const categories = CategoriesSchema.parse(json);
    return categories[0] ?? null;
}

// Todas las categorías (se usan para prerenderizar /[category] en build).
export async function getCategories() {
    'use cache'
    cacheLife('days');
    cacheTag('categories');

    const res = await fetch(`${reqUrl}/categories?per_page=100&hide_empty=true`);
    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    }

    return CategoriesSchema.parse(await res.json());
}

// Posts de una categoría (paginados).
export async function getPostsByCategory(id: number, page = 1) {
    'use cache'
    cacheLife('minutes');
    cacheTag('posts');

    const res = await fetch(`${reqUrl}/posts?categories=${id}&page=${page}&per_page=6`);
    // Página fuera de rango: WP responde 400.
    if (res.status === 400) return { posts: [], totalPages: 0 };

    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    };
    const json = await res.json();
    const posts = PostsSchema.parse(json);
    return {
        posts,
        totalPages: Number(res.headers.get('X-WP-TotalPages')),
    };
}

export async function getPostBySlug(categorySlug: string, slug: string) {
    'use cache'
    cacheLife('minutes');
    cacheTag('posts', `post-${slug}`);
    const url = `${reqUrl}/posts?slug=${encodeURIComponent(slug)}&category_slug=${encodeURIComponent(categorySlug)}`

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    }

    const json = await res.json();

    // Sin coincidencias WP devuelve [] (no existe o no es de esa categoría).
    if (!Array.isArray(json) || json.length === 0) return null;

    return PostSchema.parse(json[0]);
}

// Últimos posts publicados (se usan para prerenderizar en build).
export async function getLatestPosts(perPage = 20) {
    'use cache'
    cacheLife('minutes');
    cacheTag('posts');

    const res = await fetch(`${reqUrl}/posts?per_page=${perPage}`);
    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    }
    const json = await res.json();
    return PostsSchema.parse(json);
}


// Tags más usados primero; sin los que no tienen notas.
export async function getTags(perPage = 30) {
    'use cache'
    cacheLife('days');
    cacheTag('tags');

    const res = await fetch(`${reqUrl}/tags?per_page=${perPage}&orderby=count&order=desc&hide_empty=true`);
    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    }

    const json = await res.json();
    const tags = TagsSchema.parse(json);
    return tags;
}

export async function getTagBySlug(slug: string) {
    'use cache'
    cacheLife('days');
    cacheTag('tags', `tag-${slug}`);

    const res = await fetch(`${reqUrl}/tags?slug=${encodeURIComponent(slug)}`);
    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    }
    const json = await res.json();
    const tag = TagsSchema.parse(json);
    return tag[0] ?? null;
}

export async function getPostsByTag(id: number, page = 1) {
    'use cache'
    cacheLife('minutes');
    cacheTag('posts');
    // Notas de un tag (paginadas, 10 por página).
    const res = await fetch(`${reqUrl}/posts?tags=${id}&page=${page}`);
    if (!res.ok) {
        throw new Error(`Error ${res.status} : ${res.statusText}`);
    };
    const json = await res.json();
    const posts = PostsSchema.parse(json);
    return {
        posts,
        totalPages: Number(res.headers.get('X-WP-TotalPages')),
    };
}

// Todas las notas (solo slug, categoría y fecha de edición) para el sitemap. WP da máximo 100 por página.
export async function getSitemapPosts() {
    'use cache'
    cacheLife('hours');
    cacheTag('posts');

    const posts = [];
    let page = 1;
    let totalPages = 1;

    do {
        const res = await fetch(`${reqUrl}/posts?per_page=100&page=${page}&_fields=slug,modified_gmt,category`);
        if (!res.ok) {
            throw new Error(`Error ${res.status} : ${res.statusText}`);
        }
        posts.push(...SitemapPostsSchema.parse(await res.json()));
        totalPages = Number(res.headers.get('X-WP-TotalPages')) || 1;
        page++;
    } while (page <= totalPages);

    return posts;
}
