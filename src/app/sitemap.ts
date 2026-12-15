import type { MetadataRoute } from "next"
import { cacheLife } from "next/cache"
import { getCategories, getSitemapPosts, getTags } from "@/src/lib/wp-api"

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000"

// Prerenderizado con 'use cache' y regenerado cada hora. /favoritos no va: es noindex.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache"
  cacheLife("hours")

  const [categories, tags, posts] = await Promise.all([getCategories(), getTags(100), getSitemapPosts()])

  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "hourly", priority: 1 },
    { url: `${siteUrl}/temas`, changeFrequency: "daily", priority: 0.5 },
  ]

  const categoryPages: MetadataRoute.Sitemap = categories.map(category => ({
    url: `${siteUrl}/${category.slug}`,
    changeFrequency: "hourly",
    priority: 0.8,
  }))

  const tagPages: MetadataRoute.Sitemap = tags.map(tag => ({
    url: `${siteUrl}/temas/${tag.slug}`,
    changeFrequency: "daily",
    priority: 0.5,
  }))

  // Sin categoría no hay URL válida (/[category]/[postSlug]).
  const postPages: MetadataRoute.Sitemap = posts
    .filter(post => post.category)
    .map(post => ({
      url: `${siteUrl}/${post.category!.slug}/${post.slug}`,
      lastModified: `${post.modified_gmt}Z`,
      changeFrequency: "weekly",
      priority: 0.7,
    }))

  return [...pages, ...categoryPages, ...tagPages, ...postPages]
}
