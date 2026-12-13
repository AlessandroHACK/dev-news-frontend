import { notFound } from "next/navigation"
import { getPostsByTag, getTagBySlug, getTags } from "@/src/lib/wp-api"
import { toPlainText } from "@/src/lib/html"
import Section from "@/src/components/ui/Section"
import Title from "@/src/components/ui/Title"
import SubTitle from "@/src/components/ui/SubTitle"
import PostRowCard from "@/src/components/posts/PostRowCard"
import TagList from "@/src/components/tags/TagList"

interface Props {
    params: Promise<{ tagSlug: string }>
}

export default async function TagContent({ params }: Props) {
    const { tagSlug } = await params
    const tag = await getTagBySlug(tagSlug)
    if (!tag) notFound()

    // Independientes entre sí: se piden en paralelo.
    const [{ posts }, popularTags] = await Promise.all([getPostsByTag(tag.id), getTags(11)])
    const otherTags = popularTags.filter(item => item.id !== tag.id).slice(0, 10)
    const name = toPlainText(tag.name)

    return (
        <Section innerClassName="flex flex-col gap-4">
            <Title>Notas de {name}</Title>
            {tag.description && <p className="text-sm font-semibold text-ink-500">{tag.description}</p>}

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-4">
                <div className="flex flex-col gap-4 md:col-span-3">
                    {posts.length > 0
                        ? posts.map(post => <PostRowCard key={post.id} post={post} />)
                        : <p className="text-2xl text-ink-500">No hay notas con esta etiqueta</p>}
                </div>

                <aside>
                    <SubTitle className="mb-4">Otros temas</SubTitle>
                    <TagList tags={otherTags} />
                </aside>
            </div>
        </Section>
    )
}
