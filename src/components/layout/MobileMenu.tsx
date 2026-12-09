'use client'

import Link from "next/link"
import { Dialog } from "radix-ui"
import { FiMenu, FiX } from "react-icons/fi"
import { NAV_ITEMS } from "@/src/lib/navigation"

export default function MobileMenu() {
    return (
        <Dialog.Root>
            {/* Botón que abre el menú (solo en móvil) */}
            <Dialog.Trigger className="p-2 text-ink-300 hover:text-white md:hidden" aria-label="Abrir menú">
                <FiMenu className="h-6 w-6" />
            </Dialog.Trigger>

            <Dialog.Portal>
                {/* modal-overlay: animación de fade (globals.css) */}
                <Dialog.Overlay className="modal-overlay fixed inset-0 z-50 bg-ink-950/70" />

                {/* modal-content: animación de deslizado (globals.css) */}
                <Dialog.Content
                    aria-describedby={undefined}
                    className="modal-content fixed inset-y-0 left-0 z-50 w-72 border-t-4 border-breaking-600 bg-ink-950 p-4"
                >
                    <div className="mb-6 flex items-center justify-between">
                        <Dialog.Title className="text-lg font-black text-ink-50">Menú</Dialog.Title>
                        <Dialog.Close className="p-2 text-ink-300 hover:text-white" aria-label="Cerrar menú">
                            <FiX className="h-5 w-5" />
                        </Dialog.Close>
                    </div>

                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-ink-500">Categorías</p>
                    <ul className="mb-6 flex flex-col gap-1">
                        {NAV_ITEMS.map(item => (
                            <li key={item.path}>
                                {/* Cierra el menú al navegar */}
                                <Dialog.Close asChild>
                                    <Link href={item.path} className="block rounded px-3 py-2 font-semibold text-ink-300 hover:bg-ink-800 hover:text-white">
                                        {item.title}
                                    </Link>
                                </Dialog.Close>
                            </li>
                        ))}
                    </ul>

                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-ink-500">Mis notas</p>
                    <Dialog.Close asChild>
                        <Link href="/favoritos" className="block rounded px-3 py-2 font-semibold text-ink-300 hover:bg-ink-800 hover:text-breaking-500">
                            Notas favoritas
                        </Link>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
