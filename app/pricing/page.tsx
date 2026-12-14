import { Suspense } from 'react'
import type { Metadata } from 'next'
import PricingPage from './pricing-client'

import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  path: '/pricing',
  title: 'Passes & Pricing | LibertyIQ',
  description:
    'Free library and easy quizzes. Patriot Pass ($17.77 / 365 days) or Topic Pack ($7.77 per issue). No subscription or auto-renew.',
})

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">
          Loading pricing…
        </div>
      }
    >
      <PricingPage />
    </Suspense>
  )
}
