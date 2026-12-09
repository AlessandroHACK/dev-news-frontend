import { getPostsByCategory } from "@/src/lib/wp-api"
import PostCard from "@/src/components/posts/PostCard";
// Posición de cada post en la grilla desk
const SLOTS = [
  "md:row-span-4",
  "md:row-span-3",
  "md:row-span-3",
  "md:row-span-4",
  "md:col-start-2 md:row-start-4",
  "md:col-start-3 md:row-start-4",
]
export default async function DevelopmentSection() {
  const { posts } = await getPostsByCategory(3);
  if (posts.length === 0)  return <p className="text-4xl text-gray-600">No hay notas en esta categoria</p>;


  return (
    <div className="grid grid-cols-1 gap-4 md:h-160 md:grid-cols-4 md:grid-rows-4">
      {posts.slice(0, SLOTS.length).map((post, index) => (
        <PostCard key={post.id} post={post} className={SLOTS[index]} />
      ))}
    </div>
  );
}