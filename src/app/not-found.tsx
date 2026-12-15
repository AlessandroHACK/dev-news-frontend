import type { Metadata } from "next"
import Section from "@/src/components/ui/Section"
import NotFoundMessage from "@/src/components/ui/NotFoundMessage"

export const metadata: Metadata = {
  title: "Página no encontrada",
}

// 404 para URLs que no existen y categorías inexistentes.
export default function NotFound() {
  return (
    <Section>
      <NotFoundMessage
        title="Página no encontrada"
        description="La página que buscas no existe o fue movida."
      />
    </Section>
  )
}
