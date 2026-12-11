import Link from "next/link";

export default function Footer() {
  return (
<footer className="w-full backdrop-blur border-b-ink-800 bg-ink-950/90 mt-12">
    <div className="container-page mt-12">
          <div className="flex flex-row justify-center">
            <ul className=" text-sm text-gray-400  flex flex-row gap-4">
              <li><Link href="/" className="hover:text-breaking-500 underline">Inicio</Link></li>
              <li><Link href="/desarrollo" className="hover:text-breaking-500 hover:underline">Desarrollo</Link></li>
              <li><Link href="/ia" className="hover:text-breaking-500 hover:underline">Ia</Link></li>
              <li><Link href="/industria" className="hover:text-breaking-500 hover:underline">Industria</Link></li>
              <li><Link href="/cloud-devops" className="hover:text-breaking-500 hover:underline">Cloud y devops</Link></li>
            </ul>
          </div>
        <div className="mt-6 border-t border-breaking-600 pt-6 text-center">
          <p className="text-sm text-gray-400">
            © 2026 Mi tienda. Todos los derechos reservados.
          </p>
        </div>

    </div>
</footer>
  )
}
