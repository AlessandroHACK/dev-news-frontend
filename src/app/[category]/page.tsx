import { Suspense } from "react";
import CategoryContent from "@/src/components/category/CategoryContent";
import CategorySkeleton from "@/src/components/category/CategorySkeleton";
import CategoryPostList from "@/src/components/category/CategoryPostList";
import CategoryPostListSkeleton from "@/src/components/category/CategoryPostListSkeleton";

interface Props {
  params: Promise<{ category: string }>
   searchParams: Promise<{ page?: string }>
}


export default function CategoryPage({ params, searchParams }: Props) {
  return (
    // params se lee dentro de Suspense: el skeleton queda en el shell estático.
<>
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params}/>
    </Suspense>
    <Suspense fallback={<CategoryPostListSkeleton />}>
      <CategoryPostList params={params} searchParams={searchParams}/>
    </Suspense>
</>
  )
}
