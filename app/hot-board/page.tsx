import type { Metadata } from 'next'
import { HotBoardClient } from '@/components/hot-board/hot-board-client'
import { JsonLd } from '@/components/json-ld'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  path: '/hot-board',
  title: 'Presidential Hot Board 2028 | LibertyIQ',
  description:
    'Weekly mock ranking of projected 2028 GOP nominees from X trends, headlines, statements, and commentary, with a Liberty IQ score for each name.',
})

export default function HotBoardPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Presidential Hot Board', path: '/hot-board' },
        ])}
      />
      <HotBoardClient />
    </>
  )
}
