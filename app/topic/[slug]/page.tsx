import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TopicPageClient } from './TopicPageClient'
import { pageMetadata } from '@/lib/seo'
import { topics } from '@/lib/types'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  if (!topic) return { title: 'Topic not found | LibertyIQ' }

  return pageMetadata({
    path: `/topic/${slug}`,
    title: `${topic.title} | LibertyIQ`,
    description: topic.shortDescription,
    ogImage: `/topic/${slug}/opengraph-image`,
    ogImageAlt: `${topic.title} — LibertyIQ`,
  })
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  if (!topic) notFound()

  return <TopicPageClient params={Promise.resolve({ slug })} />
}