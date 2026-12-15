import { z } from 'zod'

// Campos de WP que llegan como { rendered: "<p>...</p>" } (title, excerpt, content).
const RenderedSchema = z.object({
    rendered: z.string(),
});

const AcfPostSchema = z.object({
    subtitle: z.string().nullish(),
    external_author: z.string().nullish(),
})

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

export const CategorySchema = z.object({
    id: z.number(),
    name: z.string(),
    slug: z.string()
})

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

export const PostsSchema = z.array(PostSchema)

export const CategoriesSchema = z.array(CategorySchema)

export const TagSchema = z.object({
    id: z.number(),
    count: z.number(),
    description: z.string(),
    name: z.string(),
    slug: z.string()
});

export const TagsSchema = z.array(TagSchema);

// Post reducido para el sitemap (se pide con _fields=slug,modified_gmt,category).
export const SitemapPostsSchema = z.array(z.object({
    slug: z.string(),
    modified_gmt: z.string(),
    category: CategorySchema.pick({ slug: true }).nullable(),
}));

export type Post = z.infer<typeof PostSchema>;
export type Posts = z.infer<typeof PostsSchema>;
export type FeaturedImage = z.infer<typeof FeaturedImageSchema>;
export type Category = z.infer<typeof CategorySchema>;
export type Tag = z.infer<typeof TagSchema>;
export type Tags = z.infer<typeof TagsSchema>;
