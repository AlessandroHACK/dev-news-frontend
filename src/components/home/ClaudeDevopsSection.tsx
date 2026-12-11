import { getPostsByCategory } from "@/src/lib/wp-api"
import PostCard from "../posts/PostCard";

const SLOTS =[
    "md:row-span-4",
    "md:row-span-2",
    "md:row-span-2",
    "md:row-span-2",
    "md:row-span-2",
    "md:row-span-2",
]
export default async function ClaudeDevopsSection() {
  const {posts} = await getPostsByCategory(6);
  if(posts.length === 0) return <p className="text-4xl text-gray-600">No hay notas en esta categoria</p>;

    return (
  <div className="grid grid-cols-1 gap-4 md:h-160 md:grid-cols-3 md:grid-rows-4">
                  {posts.slice(0, SLOTS.length).map((post, index) => (
                    <PostCard key={post.id} post={post} className={SLOTS[index]} />
                  ))}
    </div>
  )
}
