import Section from "@/src/components/ui/Section"
import NotFoundMessage from "@/src/components/ui/NotFoundMessage"

// 404 de notas: la nota no existe o no pertenece a la categoría de la URL.
export default function PostNotFound() {
  return (
    <Section>
      <NotFoundMessage
        title="Nota no encontrada"
        description="Esta nota no existe, fue eliminada o cambió de categoría."
      />
    </Section>
  )
}
