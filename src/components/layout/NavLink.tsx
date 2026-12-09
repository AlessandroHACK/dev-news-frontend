import Link from "next/link"

interface Props {
    href: string
    children: React.ReactNode
    isActive?: boolean
}

// Enlace del menú. No lee la URL: el estado activo lo calcula MainNav.
export default function NavLink({ href, children, isActive = false }: Props) {
    return (
        <Link
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={`relative block py-1 text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors
                after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-breaking-600 after:transition-transform after:duration-200
                ${isActive
                    ? 'text-breaking-700 after:scale-x-100 dark:text-breaking-400'
                    : 'text-ink-600 after:scale-x-0 hover:text-ink-900 hover:after:scale-x-100 dark:text-ink-300 dark:hover:text-white'}`}
        >
            {children}
        </Link>
    )
}
