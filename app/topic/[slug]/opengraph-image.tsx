import { renderOgImage } from '@/lib/og-shared'
import { topics } from '@/lib/types'

export const runtime = 'edge'
export const alt = 'LibertyIQ topic'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

type Props = { params: Promise<{ slug: string }> }

export default async function Image({ params }: Props) {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  const title = topic?.title ?? 'LibertyIQ issue'
  const subtitle = topic?.shortDescription

  return renderOgImage({
    eyebrow: 'Issue library',
    title,
    subtitle,
  })
}