// Misma estructura y medidas que PostDetail para evitar saltos de layout (CLS).
export default function PostDetailSkeleton() {
  return (
    <div
      className="container-page flex animate-pulse flex-col gap-8 pb-16"
      aria-busy="true"
      aria-label="Cargando nota"
    >
      {/* Encabezado */}
      <div className="mx-auto flex w-full flex-col gap-4">
        <div className="h-4 w-24 rounded bg-ink-800" />
        <div className="flex flex-col gap-3">
          <div className="h-9 w-full rounded bg-ink-800 md:h-12" />
          <div className="h-9 w-2/3 rounded bg-ink-800 md:h-12" />
        </div>
        <div className="h-6 w-3/4 rounded bg-ink-800" />
        <div className="h-4 w-48 rounded bg-ink-800" />
      </div>

      {/* Imagen */}
      <div className="mx-auto aspect-video w-full max-w-5xl rounded-lg bg-ink-800" />

      {/* Párrafos */}
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
        <div className="h-4 w-full rounded bg-ink-800" />
        <div className="h-4 w-full rounded bg-ink-800" />
        <div className="h-4 w-5/6 rounded bg-ink-800" />
        <div className="h-4 w-full rounded bg-ink-800" />
        <div className="h-4 w-2/3 rounded bg-ink-800" />
      </div>
    </div>
  )
}
