import { PresidentsGuideClient } from '@/components/presidents/presidents-guide-client'
import { JsonLd } from '@/components/json-ld'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = pageMetadata({
  path: '/presidents',
  title: 'U.S. Presidencies Reference (1789–2026) | LibertyIQ',
  description:
    'Interactive nonpartisan guide to all 47 U.S. presidencies: party systems, era profiles, policy examples, charts, and downloadable PDF.',
})

export default function PresidentsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'U.S. Presidencies', path: '/presidents' },
        ])}
      />
      <PresidentsGuideClient />
    </>
  )
}