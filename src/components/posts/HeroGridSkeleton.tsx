import { SLOTS } from "./HeroGrid";

export default function HeroGridSkeleton() {
  return (
    // Misma grilla que HeroGrid para evitar saltos de layout
    <div
      className="grid grid-cols-1 gap-4 md:h-160 md:grid-cols-4 md:grid-rows-4"
      aria-busy="true"
      aria-label="Cargando noticias destacadas"
    >
      {SLOTS.map((slot, index) => (
        <div
          key={slot}
          className={`relative h-64 animate-pulse overflow-hidden rounded-lg bg-ink-800 md:h-auto ${slot}`}
        >
          {/* Placeholders del título (y subtítulo en el principal) */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4">
            <div className={`rounded bg-ink-700 ${index === 0 ? "h-8 w-3/4" : "h-5 w-2/3"}`} />
            {index === 0 && <div className="h-4 w-1/2 rounded bg-ink-700" />}
          </div>
        </div>
      ))}
    </div>
  );
}