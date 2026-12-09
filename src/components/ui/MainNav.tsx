'use client'

import { usePathname } from "next/navigation"
import { NAV_ITEMS } from "@/src/lib/navigation"
import NavLink from "./NavLink"

// Lista de enlaces. Con pathname = null ningún enlace se marca activo (se usa como fallback).
export function NavList({ pathname }: { pathname: string | null }) {
    return (
        <ul className="flex items-center gap-6">
            {NAV_ITEMS.map(item => (
                <li key={item.path}>
                    <NavLink
                        href={item.path}
                        isActive={pathname !== null && (pathname === item.path || pathname.startsWith(`${item.path}/`))}
                    >
                        {item.title}
                    </NavLink>
                </li>
            ))}
        </ul>
    )
}

// Lee la URL para marcar la categoría activa. Debe ir dentro de <Suspense> (usePathname).
export default function MainNav() {
    const pathname = usePathname()
    return <NavList pathname={pathname} />
}
