import FavoritesContent from "@/src/components/favorites/FavoritesContent"
import Section from "@/src/components/ui/Section"
import Title from "@/src/components/ui/Title"
import { Metadata } from "next"

// src/app/favoritos/page.tsx
export const metadata: Metadata = {
  title: "Favoritos",
  robots: { index: false }, // es contenido del usuario, no se indexa
}

export default function FavoritesPage() {
  return (
    <Section id="favoritos" innerClassName="flex flex-col gap-4">
      <Title>Tus notas favoritas</Title>
      <FavoritesContent />   {/* cliente: solo la lista */}
    </Section>
  )
}