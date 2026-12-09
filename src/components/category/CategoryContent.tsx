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
    <Section>
   <Title className="">{data.name}</Title> 
   {posts.length > 0 ? <HeroGrid posts={posts}/> : <p className='text-4xl text-gray-600'>No hay notas en esta categoria</p>}
    </Section>
  )
}
