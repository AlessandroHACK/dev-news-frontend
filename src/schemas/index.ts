import { z } from 'zod'

// Campos de WP que llegan como { rendered: "<p>...</p>" } (title, excerpt, content).
const RenderedSchema = z.object({
    rendered: z.string(),
});

// Campos personalizados de ACF.
const AcfPostSchema = z.object({
    subtitle: z.string().nullish(),
    external_author: z.string().nullish(),
})

// Un tamaño de imagen (thumbnail, medium, large, full).
const ImageSizeSchema = z.object({
    url: z.string(),
    width: z.number(),
    height: z.number(),
})

// Campo "featured_image" que agrega el plugin dev-news-core.
const FeaturedImageSchema = z.object({
    alt: z.string(),
    sizes: z.object({
        thumbnail: ImageSizeSchema.optional(),
        medium: ImageSizeSchema.optional(),
        large: ImageSizeSchema.optional(),
        full: ImageSizeSchema,
    }),
})

// Una categoría (de /wp-json/wp/v2/categories y del campo "category" del post).
export const CategorySchema = z.object({
    id: z.number(),
    name: z.string(),
    slug: z.string()
})

// Un post de /wp-json/wp/v2/posts.
export const PostSchema = z.object({
    id: z.number(),
    slug: z.string(),
    date: z.string(),
    sticky: z.boolean(),
    title: RenderedSchema,
    excerpt: RenderedSchema,
    content: RenderedSchema,
    acf: AcfPostSchema,
    featured_image: FeaturedImageSchema.nullable(),
    category: CategorySchema.nullable(),
});

// Lista de posts (el endpoint devuelve un arreglo).
export const PostsSchema = z.array(PostSchema)

// Lista de categorías (el endpoint devuelve un arreglo).
export const CategoriesSchema = z.array(CategorySchema)

//temas - tags
export const TagSchema = z.object({
    id: z.number(),
    count: z.number(),
    description: z.string(),
    name: z.string(),
    slug: z.string()
});

export const TagsSchema = z.array(TagSchema);

// Tipos de TypeScript generados desde los esquemas.
export type Post = z.infer<typeof PostSchema>;
export type Posts = z.infer<typeof PostsSchema>;
export type FeaturedImage = z.infer<typeof FeaturedImageSchema>;
export type Category = z.infer<typeof CategorySchema>;
export type Tag = z.infer<typeof TagSchema>;
export type Tags = z.infer<typeof TagsSchema>;
