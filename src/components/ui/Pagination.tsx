import Link from "next/link"
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5"
import { generatePaginationNumbers } from "@/src/lib"

interface Props {
  currentPage: number   // ya validada en el servidor
  totalPages: number
  basePath: string      // ej. "/ia"
}

const base = "flex h-10 min-w-10 items-center justify-center rounded px-3 text-sm font-semibold transition-colors"
const idle = `${base} text-ink-900 hover:bg-ink-200`
const disabled = `${base} text-ink-300`

export default function Pagination({ currentPage, totalPages, basePath }: Props) {
  if (totalPages <= 1) return null

  // Página 1 sin parámetro; #notas para no subir al hero.
  const href = (page: number) => (page === 1 ? `${basePath}#notas` : `${basePath}?page=${page}#notas`)
  const pages = generatePaginationNumbers(currentPage, totalPages)

  return (
    <nav aria-label="Paginación" className="mt-8 flex justify-center">
      <ul className="flex flex-wrap items-center gap-1">
        <li>
          {currentPage > 1
            ? <Link href={href(currentPage - 1)} aria-label="Página anterior" className={idle}><IoChevronBackOutline size={20} aria-hidden /></Link>
            : <span aria-disabled="true" className={disabled}><IoChevronBackOutline size={20} aria-hidden /></span>}
        </li>

        {pages.map((page, i) => (
          <li key={`${page}-${i}`}>
            {page === "..."
              ? <span className={disabled}>…</span>
              : <Link
                  href={href(page)}
                  aria-current={page === currentPage ? "page" : undefined}
                  className={page === currentPage ? `${base} bg-breaking-600 text-white` : idle}
                >
                  {page}
                </Link>}
          </li>
        ))}

        <li>
          {currentPage < totalPages
            ? <Link href={href(currentPage + 1)} aria-label="Página siguiente" className={idle}><IoChevronForwardOutline size={20} aria-hidden /></Link>
            : <span aria-disabled="true" className={disabled}><IoChevronForwardOutline size={20} aria-hidden /></span>}
        </li>
      </ul>
    </nav>
  )
}