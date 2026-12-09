import { Suspense } from "react";
import CategoryContent from "@/src/components/category/CategoryContent";
import CategorySkeleton from "@/src/components/category/CategorySkeleton";

interface Props {
  params: Promise<{ category: string }>
}


export default function CategoryPage({ params }: Props) {
  return (
    // params se lee dentro de Suspense: el skeleton queda en el shell estático.
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params}/>
    </Suspense>
  )
}
