import { getFeaturedPosts } from "@/src/lib/wp-api"
import HeroGrid from "@/src/components/posts/HeroGrid"

export default async function HomeHero() {
  const posts = await getFeaturedPosts();

  // Sin posts destacados no se muestra el hero.
  if (posts.length === 0) return null;

  return <HeroGrid posts={posts} />
}
