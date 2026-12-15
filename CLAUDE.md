@AGENTS.md

# Dev News: frontend

Sitio de noticias de tecnología. **Next.js 16 (App Router) + WordPress headless (REST API)**.
Este repo es solo el frontend; WordPress vive en `../wp-dev-news` (Docker + plugin `dev-news-core`).

- Stack: Next 16.5, React 19, TypeScript, Tailwind CSS v4 (+ `@tailwindcss/typography`), zod 4, zustand 5, radix-ui, react-icons.
- `next.config.ts`: `cacheComponents: true` y `partialPrefetching: true`.
- Variables (`.env`, solo servidor): `WP_API_URL=http://localhost:8080/wp-json/wp/v2`
- Comandos: `npm run dev` · `npm run build` · `npm run lint`
- Antes de usar una API de Next, leer la guía en `node_modules/next/dist/docs/` (esta versión cambia APIs).

## Estructura

```
src/
├── app/
│   ├── layout.tsx                  # Layout raíz: Header + FavoritesHydration + <main>
│   ├── page.tsx                    # Portada (100% estática)
│   ├── not-found.tsx               # 404 general (URLs inexistentes y categorías)
│   ├── globals.css                 # Paleta (@theme), container-page, prose-devnews, alineación de imágenes WP
│   ├── [category]/
│   │   ├── layout.tsx
│   │   ├── page.tsx                # Categoría: generateStaticParams + hero y lista (?page) en <Suspense>
│   │   └── [postSlug]/
│   │       ├── page.tsx            # Nota: generateStaticParams + generateMetadata + <Suspense>
│   │       └── not-found.tsx       # 404 de notas
│   ├── temas/
│   │   ├── page.tsx                # Temas populares (estática, sin Suspense)
│   │   └── [tagSlug]/              # page.tsx (generateStaticParams + generateMetadata + <Suspense>) + not-found.tsx (temas populares)
│   ├── favoritos/page.tsx          # Favoritos del usuario (localStorage)
│   └── sitemap.ts                  # /sitemap.xml: 'use cache' + cacheLife('hours'); usa SITE_URL
├── components/
│   ├── layout/                     # Header, MainNav (cliente, usePathname), NavLink, MobileMenu
│   ├── home/                       # HomeHero (destacados) + secciones por categoría de la portada
│   ├── category/                   # CategoryContent (hero) + CategoryPostList (lista paginada) + skeletons
│   ├── tags/                       # TagContent (async, lee params) + TagSkeleton + TagList (chips de tags)
│   ├── posts/                      # PostCard, PostRowCard, HeroGrid(+Skeleton), PostDetail(+Skeleton), PostContent (HTML de WP)
│   ├── favorites/                  # FavoritesHydration (carga localStorage), AddToFavorites, FavoritesContent (cliente)
│   └── ui/                         # Genéricos sin datos ni dominio: Section, SectionHeader, Title, SubTitle, Pagination, NotFoundMessage
│   # Regla: ui/ = genérico; lo que conoce Post/Category o pide datos va a su dominio.
│   # Si lo usan varios dominios, va al dominio del dato que pinta (ej. HeroGrid → posts/).
├── lib/
│   ├── wp-api.ts                   # Única capa de acceso a WordPress ('server-only', 'use cache')
│   ├── navigation.ts               # NAV_ITEMS (categorías del menú)
│   ├── html.ts                     # toPlainText (quita HTML y decodifica entidades)
│   └── index.ts                    # dateFormat, generatePaginationNumbers
├── schemas/index.ts                # Esquemas zod de la API de WP + tipos (Post, Category...)
└── store/post-store.ts             # favorites (zustand + persist en localStorage)
```

Rutas: `/` · `/[category]` (ej. `/ia`) · `/[category]/[postSlug]` (ej. `/ia/mi-nota`) · `/temas` · `/temas/[tagSlug]` · `/favoritos`.
El post solo se muestra si pertenece a la categoría de la URL (si no, `notFound()`).
Rutas en español, código en inglés (`app/temas/` → `components/tags/`, `getTags`). Parámetros de consulta en inglés (`?page`).
No crear en WP categorías con slug `temas` o `favoritos`: las rutas fijas le ganan a `/[category]`.

## Estrategia de caché y streaming (Cache Components)

Regla general: **los datos se cachean con `'use cache'` y las páginas son estáticas. `<Suspense>` solo envuelve lo que depende de la URL (`params`, `usePathname`), nunca los datos cacheados.**

### Caché de datos (`src/lib/wp-api.ts`)

| Función | `cacheLife` | `cacheTag` |
|---|---|---|
| `getFeaturedPosts` | `minutes` | `posts` |
| `getLatestPosts` | `minutes` | `posts` |
| `getPostsByCategory` | `minutes` | `posts` |
| `getPostBySlug` | `minutes` | `posts`, `post-{slug}` |
| `getCategories` | `days` | `categories` |
| `getCategoryBySlug` | `days` | `categories`, `category-{slug}` |
| `getTags` (ordenados por uso, sin vacíos) | `days` | `tags` |
| `getTagBySlug` | `days` | `tags`, `tag-{slug}` |
| `getPostsByTag` | `minutes` | `posts` |
| `getSitemapPosts` (todas, solo slug/categoría/fecha) | `hours` | `posts` |

- `minutes` = revalida cada 1 min y expira en 1 h. Entra en el shell estático. **No usar `seconds`**: expira en menos de 5 min y queda fuera del prerender.
- Etiquetas pensadas para revalidar bajo demanda desde un webhook de WP: `revalidateTag('posts')`, `revalidateTag('post-mi-slug')`.

### Dónde va `<Suspense>` y por qué

| Componente | ¿Suspense? | Motivo |
|---|---|---|
| `Header` (layout raíz) | No | Estático; forma parte del shell de todas las páginas |
| `MainNav` (dentro del Header) | **Sí** | Usa `usePathname()`; en rutas dinámicas es dato de la URL. Fallback: los mismos enlaces sin marcar (`NavList pathname={null}`) |
| `MobileMenu` | No | Cliente, pero no lee la URL |
| `HomeHero` (portada) | No | Solo datos con `'use cache'`: se incluyen en el HTML estático |
| `CategoryContent` | **Sí** | Hace `await params`. Fallback: `CategorySkeleton` |
| `CategoryPostList` | **Sí** | Lee `params` y `searchParams` (`?page`). Fallback: `CategoryPostListSkeleton` |
| `PostDetail` | **Sí** | Hace `await params`. Fallback: `PostDetailSkeleton` |
| `/temas` (página) | No | Solo `getTags` con `'use cache'`: estática |
| `TagContent` | **Sí** | Hace `await params`. Fallback: `TagSkeleton` |
| `FavoritesHydration` | No | No pinta nada; lee `localStorage` en `useEffect` |

### Renderizado por ruta (`generateStaticParams`)

| Ruta | Estrategia | Qué se genera en el build |
|---|---|---|
| `/` | Estática (○) + revalida por `cacheLife` | Toda la página |
| `/[category]` | Todas en el build (◐) | `getCategories()` (sin vacías). Título y hero estáticos; la lista con `?page` se genera por petición (datos cacheados) |
| `/[category]/[postSlug]` | ISR con App Shell | `getLatestPosts(20)` (○). Las demás: App Shell (genérico o por categoría) en la 1.ª visita y caché después |
| `/temas` | Estática (○) | Toda la página |
| `/temas/[tagSlug]` | ISR con App Shell | `getTags(20)`, los más usados (○). Los demás en su 1.ª visita |
| `/favoritos` | Shell estático + cliente | Contenido desde `localStorage` |

- Las claves de `generateStaticParams` se llaman igual que las carpetas (`category`, `postSlug`, `tagSlug`) y debe devolver al menos un elemento.
- La revalidación de la página la marca el `cacheLife` **más corto** que use (ej. `/temas/[tagSlug]` usa `days` y `minutes` → `1m`).
- `◐` en `/[category]` es esperado: solo la lista depende de la petición.
- Probar con `npm run build && npm run start`; en `npm run dev` todo se renderiza por petición.

### Reglas

1. **Datos de WP** → función en `wp-api.ts` con `'use cache'` + `cacheLife` + `cacheTag`. Sin `<Suspense>`.
2. **`params` / `searchParams`** → no hacer `await` en la página ni en el layout. Pasar la promesa a un componente hijo y envolverlo en `<Suspense>`.
3. **Hooks de URL en cliente** (`usePathname`, `useParams`, `useSearchParams`) → aislarlos en un componente pequeño dentro de `<Suspense>` con un fallback del mismo tamaño.
4. **Rutas dinámicas** → `generateStaticParams` debe devolver al menos un elemento (con Cache Components, un arreglo vacío rompe el build).
5. **Skeletons** → misma estructura y medidas que el contenido real (evita CLS).
6. **`notFound()`** dentro de `<Suspense>` responde 200 con `<meta name="robots" content="noindex">`. Es lo esperado.
7. **Estado del usuario** (favorites) → componentes cliente pequeños (`"use client"`) que leen `useFavoritesPosts` y esperan a `hydrated` antes de pintar el estado.

### Ejemplos

Función de datos cacheada:

```ts
// src/lib/wp-api.ts
export async function getPostBySlug(categorySlug: string, slug: string) {
  'use cache'
  cacheLife('minutes')
  cacheTag('posts', `post-${slug}`)

  const res = await fetch(`${reqUrl}/posts?slug=${encodeURIComponent(slug)}&category_slug=${encodeURIComponent(categorySlug)}`)
  if (!res.ok) throw new Error(`Error ${res.status} : ${res.statusText}`)

  const json = await res.json()
  if (!Array.isArray(json) || json.length === 0) return null
  return PostSchema.parse(json[0])
}
```

Página con parámetros dinámicos (shell estático + streaming del contenido):

```tsx
// src/app/[category]/[postSlug]/page.tsx
export async function generateStaticParams() {
  const posts = await getLatestPosts(20)
  return posts.map(p => ({ category: p.category?.slug ?? "sin-categoria", postSlug: p.slug }))
}

export default function PostPage({ params }: Props) {
  // No se hace await aquí: la promesa se pasa al hijo dentro de Suspense.
  return (
    <Suspense fallback={<PostDetailSkeleton />}>
      <PostDetail params={params} />
    </Suspense>
  )
}

// src/components/posts/PostDetail.tsx
export default async function PostDetail({ params }: Props) {
  const { category, postSlug } = await params
  const post = await getPostBySlug(category, postSlug)
  if (!post) notFound()
  // ...
}
```

Página sin datos de la URL (todo estático, sin Suspense):

```tsx
// src/app/page.tsx
export default function Home() {
  return (
    <Section>
      <Title>Noticias de hoy</Title>
      <HomeHero /> {/* async + 'use cache' → entra en el HTML estático */}
    </Section>
  )
}
```

Hook de URL aislado en cliente:

```tsx
// Header.tsx (servidor)
<Suspense fallback={<NavList pathname={null} />}>
  <MainNav />
</Suspense>

// MainNav.tsx
'use client'
export default function MainNav() {
  const pathname = usePathname()
  return <NavList pathname={pathname} />
}
```

## Convenciones

- Comentarios en español, cortos y de una línea, solo en las partes clave.
- Imágenes de WP con `next/image`; la imagen principal (LCP) con `loading="eager"` + `fetchPriority="high"` y medidas reales.
- El HTML de WP se pinta con `dangerouslySetInnerHTML` dentro de `prose prose-devnews` (estilos en `globals.css`).
- Títulos de WP: `toPlainText(post.title.rendered)` (vienen con entidades HTML).
