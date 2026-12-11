import Link from "next/link"
import { Suspense } from "react"
import { IoHeartOutline } from "react-icons/io5"
import MobileMenu from "./MobileMenu"
import MainNav, { NavList } from "./MainNav"

// Header estático: forma parte del shell de todas las páginas.
export default function Header() {
  return (
        <header className="sticky top-0 z-50 border-t-4 border-breaking-600 border-b backdrop-blur border-b-ink-800 bg-ink-950/90">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
                {/* Botón de menú (móvil) + logo en la misma fila */}
                <div className="flex items-center gap-2">
                    <MobileMenu />
                    <Link href="/" className="group flex items-center text-2xl font-black tracking-tight" aria-label="Dev News, ir al inicio">
                        <span className="text-ink-900 dark:text-ink-50">DEV</span>
                        <span className="ml-1 bg-breaking-600 px-2 text-white transition-colors group-hover:bg-breaking-700">NEWS</span>
                    </Link>
                </div>

                <nav aria-label="Menú principal" className="hidden md:block">
                    {/* Solo el estado "activo" depende de la URL: el fallback pinta los mismos enlaces sin marcar. */}
                    <Suspense fallback={<NavList pathname={null} />}>
                        <MainNav />
                    </Suspense>
                </nav>
                          <Link  href='/favorites' className="hidden md:block">
                            <IoHeartOutline className="h-8 w-8 text-breaking-500" />
                          </Link>
            </div>
        </header>
  )
}
