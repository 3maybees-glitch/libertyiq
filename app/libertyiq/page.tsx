import type { Metadata } from 'next'
import { topics } from '@/lib/types'
import { pageMetadata } from '@/lib/seo'
import { LibertyIQClient } from './LibertyIQClient'

export const metadata: Metadata = pageMetadata({
  path: '/libertyiq',
  title: 'LibertyIQ Quizzes & Ranks | LibertyIQ',
  description:
    'Track quiz progress on every issue, earn ranks from Intern to Chief Strategist, and unlock medium and hard levels with a pass.',
})

export default function LibertyIQPage() {
  return <LibertyIQClient topics={topics} />;
}
