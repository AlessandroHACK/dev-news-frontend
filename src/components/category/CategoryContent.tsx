import React from 'react'
import Section from '@/src/components/ui/Section';
import Title from '@/src/components/ui/Title';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getPostsByCategory } from '@/src/lib/wp-api';
import HeroGrid from '@/src/components/posts/HeroGrid';

interface Props {
  params: Promise<{ category: string }>
}
export default async function CategoryContent({ params }: Props) {

  const {category} = await params;
  const data = await getCategoryBySlug(category);
  if(!data) notFound()

    const { posts, totalPages } = await getPostsByCategory(data.id);
    
  return (
    <Section innerClassName="flex flex-col gap-4">
   <Title>{data.name}</Title> 
   {posts.length > 0 ? <HeroGrid posts={posts}/> : <p className='text-lg text-ink-500'>No hay notas en esta categoria</p>}
    </Section>
  )
}
