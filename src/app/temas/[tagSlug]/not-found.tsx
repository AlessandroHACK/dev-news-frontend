import { getTags } from "@/src/lib/wp-api"
import Section from "@/src/components/ui/Section"
import SubTitle from "@/src/components/ui/SubTitle"
import NotFoundMessage from "@/src/components/ui/NotFoundMessage"
import TagList from "@/src/components/tags/TagList"

// 404 de temas: en lugar de notas sugiere los temas más usados.
export default async function TagNotFound() {
  const tags = await getTags(15)

  return (
    <Section>
      <NotFoundMessage
        title="Tema no encontrado"
        description="Este tema no existe o ya no tiene notas. Prueba con alguno de los más populares."
      >
        <SubTitle className="mt-8">Temas populares</SubTitle>
        <TagList tags={tags} />
      </NotFoundMessage>
    </Section>
  )
}
