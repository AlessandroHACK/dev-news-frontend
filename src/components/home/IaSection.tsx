import { getPostsByCategory } from "@/src/lib/wp-api"
import PostCard from "@/src/components/posts/PostCard";

const SLOTS = [
    "md:row-span-3",
    "md:row-span-3",
    "md:row-span-3",
    "md:row-span-3",
    "md:col-span-2 md:row-start-4",
    "md:col-span-2 md:col-start-3"
]
export default async function IaSection() {
    const {posts} = await getPostsByCategory(4);
      if (posts.length === 0)  return <p className="text-lg text-ink-500">No hay notas en esta categoria</p>;

  return (
  <div className="grid grid-cols-1 gap-4 md:h-160 md:grid-cols-4 md:grid-rows-4">
            {posts.slice(0, SLOTS.length).map((post, index) => (
              <PostCard key={post.id} post={post} className={SLOTS[index]} />
            ))}
    </div>
  )
}
