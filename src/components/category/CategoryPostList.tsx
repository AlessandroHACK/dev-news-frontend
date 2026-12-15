import { getCategoryBySlug, getPostsByCategory } from "@/src/lib/wp-api";
import { notFound } from "next/navigation";
import Section from "../ui/Section";
import SubTitle from "../ui/SubTitle";
import PostRowCard from "../posts/PostRowCard";
import Pagination from "../ui/Pagination";

interface Props {
    params: Promise<{ category: string }>
    searchParams: Promise<{ page?: string }>
}

export default async function CategoryPostList({ params, searchParams }: Props) {
    const [{ category }, { page }] = await Promise.all([params, searchParams]);

    // Valida la página: cualquier valor raro cuenta como 1.
    const validPage = Math.max(1, Math.floor(Number(page)) || 1);

    const data = await getCategoryBySlug(category);
    if (!data) notFound();

    // La lista empieza en la página 2 de WP (la 1 es el hero).
    const { posts, totalPages } = await getPostsByCategory(data.id, validPage + 1);
    const listPages = Math.max(0, totalPages - 1);

    if (posts.length === 0) {
        if (validPage > 1) notFound()   // ?page=99
        return null                // categoría con 6 notas o menos: solo hero
    }
    return (
 <Section id="notas" innerClassName="flex flex-col mt-12">
      <SubTitle>Más notas</SubTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-1 gap-4 mt-4">
        {posts.map(post => <PostRowCard key={post.id} post={post} />)}
      </div>
    <Pagination currentPage={validPage} totalPages={listPages} basePath={`/${category}`} /> 
    </Section>
    )
}
