import Section from "@/src/components/ui/Section"

// Misma estructura que CategoryPostList (subtítulo + 6 tarjetas + paginación) para evitar saltos de layout.
export default function CategoryPostListSkeleton() {
  return (
    <Section innerClassName="flex flex-col mt-12">
      <div className="h-7 w-40 animate-pulse rounded bg-ink-300 md:h-8" />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex h-28 overflow-hidden rounded-lg border border-ink-200 border-l-4 border-l-ink-300 bg-ink-50 md:h-32">
            <div className="w-1/3 shrink-0 animate-pulse bg-ink-300" />
            <div className="flex flex-1 flex-col justify-center gap-2 px-4">
              <div className="h-3 w-20 animate-pulse rounded bg-ink-300" />
              <div className="h-4 w-full animate-pulse rounded bg-ink-300" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-ink-300" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-10 w-10 animate-pulse rounded bg-ink-300" />
        ))}
      </div>
    </Section>
  )
}
