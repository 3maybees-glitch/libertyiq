import type { Metadata } from 'next'
import { HomeClient } from './HomeClient'
import { JsonLd } from '@/components/json-ld'
import { organizationAndWebsiteJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: 'LibertyIQ — Conservative Worldviews Library',
  description:
    'Free Christian-conservative library: structured arguments, easy quizzes, debate one-pagers, and 119th Congress committee context on 14 civic issues.',
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationAndWebsiteJsonLd()} />
      <HomeClient />
    </>
  )
}