import Section from "@/src/components/ui/Section"

// Misma estructura que TagContent (título + notas + barra de tags) para evitar saltos de layout.
export default function TagSkeleton() {
    return (
        <Section innerClassName="flex flex-col gap-4">
            <div className="h-8 w-64 animate-pulse rounded bg-ink-300 md:h-10" />
            <div className="h-4 w-96 max-w-full animate-pulse rounded bg-ink-300" />

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-4">
                <div className="flex flex-col gap-4 md:col-span-3">
                    {Array.from({ length: 4 }, (_, i) => (
                        <div key={i} className="h-28 animate-pulse rounded-lg bg-ink-300 md:h-32" />
                    ))}
                </div>

                <div>
                    <div className="mb-4 h-7 w-40 animate-pulse rounded bg-ink-300" />
                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: 8 }, (_, i) => (
                            <div key={i} className="h-7 w-24 animate-pulse rounded-xl bg-ink-300" />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}
