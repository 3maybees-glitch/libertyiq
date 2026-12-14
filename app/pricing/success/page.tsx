import { Suspense } from 'react'
import type { Metadata } from 'next'
import PricingSuccessClient from './success-client'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  path: '/pricing/success',
  title: 'Pass confirmed | LibertyIQ',
  description: 'Your LibertyIQ pass is active. Return to quizzes, speaking trainer, and full library access.',
  robots: { index: false, follow: false },
})

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">
          Confirming…
        </div>
      }
    >
      <PricingSuccessClient />
    </Suspense>
  )
}
