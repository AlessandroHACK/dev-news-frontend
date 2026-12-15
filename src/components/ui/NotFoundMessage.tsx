import Link from "next/link"
import Title from "@/src/components/ui/Title"

interface Props {
  title: string
  description: string
  children?: React.ReactNode
}

export default function NotFoundMessage({ title, description, children }: Props) {
  return (
    <div className="flex flex-col gap-4 py-8">
      <p className="text-6xl font-black text-breaking-600 md:text-8xl">404</p>
      <Title>{title}</Title>
      <p className="max-w-2xl text-lg text-ink-600">{description}</p>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded-lg bg-breaking-600 px-5 py-2 font-semibold text-white transition-colors hover:bg-breaking-700">
          Ir a la portada
        </Link>
        <Link href="/temas" className="rounded-lg border border-ink-300 px-5 py-2 font-semibold text-ink-900 transition-colors hover:border-breaking-600 hover:text-breaking-600">
          Ver temas
        </Link>
      </div>

      {children}
    </div>
  )
}
