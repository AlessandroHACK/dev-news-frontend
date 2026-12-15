import Link from "next/link";
import { NAV_ITEMS } from "@/src/lib/navigation";

const FOOTER_LINKS = [{ title: "Inicio", path: "/" }, ...NAV_ITEMS, { title: "Favoritos", path: "/favoritos" }];

export default function Footer() {
  return (
    <footer className="mt-12 w-full border-t-4 border-breaking-600 bg-ink-950 py-10">
      <div className="container-page flex flex-col items-center gap-6">
        <Link href="/" className="text-xl font-black tracking-tight" aria-label="Dev News, ir al inicio">
          <span className="text-ink-50">DEV</span>
          <span className="ml-1 bg-breaking-600 px-2 text-white">NEWS</span>
        </Link>

        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink-400">
            {FOOTER_LINKS.map(link => (
              <li key={link.path}>
                <Link href={link.path} className="transition-colors hover:text-breaking-500">
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="w-full border-t border-ink-800 pt-6 text-center text-sm text-ink-500">
          © 2026 Dev News. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
