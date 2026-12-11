// Mismas medidas que la lista de FavoritesContent (evita saltos al cargar)
export default function FavoritesSkeleton() {
  return (
    <div className="flex w-full flex-col gap-3 md:max-w-3xl" aria-busy="true" aria-label="Cargando favoritos">
      <div className="h-4 w-32 animate-pulse rounded bg-ink-300" />

      <ul className="flex flex-col gap-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <li key={index} className="flex animate-pulse items-center gap-4 rounded-lg border border-ink-200 bg-ink-50 p-3">
            <div className="h-20 w-28 shrink-0 rounded-md bg-ink-300" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="h-3 w-20 rounded bg-ink-300" />
              <div className="h-4 w-4/5 rounded bg-ink-300" />
              <div className="h-4 w-1/2 rounded bg-ink-300" />
            </div>
            <div className="h-9 w-9 shrink-0 rounded-full bg-ink-300" />
          </li>
        ))}
      </ul>
    </div>
  )
}
