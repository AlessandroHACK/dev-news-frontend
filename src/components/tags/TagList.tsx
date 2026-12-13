import Link from "next/link"
import { toPlainText } from "@/src/lib/html"
import type { Tags } from "@/src/schemas"

interface Props {
    tags: Tags
    className?: string
}

// Lista de tags como chips; se usa en /temas y en la barra lateral de cada tag.
export default function TagList({ tags, className = "" }: Props) {
    return (
        <ul className={`flex flex-wrap gap-2 ${className}`}>
            {tags.map(tag => (
                <li key={tag.id}>
                    <Link
                        href={`/temas/${tag.slug}`}
                        className="block w-fit rounded-xl border border-ink-300 px-6 py-1 text-sm font-semibold uppercase tracking-wide text-ink-900 transition-colors hover:border-breaking-600 hover:text-breaking-600"
                    >
                        {toPlainText(tag.name)}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
