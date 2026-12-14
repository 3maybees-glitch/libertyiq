import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getEntitlementFromCookies } from '@/lib/entitlements'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  path: '/speaking-trainer',
  title: 'Speaking Trainer | LibertyIQ',
  description:
    'Patriot Pass feature: practice speeches with filler-word feedback and sharpen delivery on the issues you study in LibertyIQ.',
})

export default async function SpeakingTrainerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const entitlement = await getEntitlementFromCookies()
  if (!entitlement) {
    redirect('/pricing?upgrade=1')
  }

  return <>{children}</>
}
