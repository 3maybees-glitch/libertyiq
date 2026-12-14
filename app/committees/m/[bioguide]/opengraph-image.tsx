import { renderOgImage } from '@/lib/og-shared'
import { getMember, memberCitation, partyName } from '@/lib/committees/roster'

export const runtime = 'edge'
export const alt = 'Congress member — LibertyIQ'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

type Props = { params: Promise<{ bioguide: string }> }

export default async function Image({ params }: Props) {
  const { bioguide } = await params
  const member = getMember(bioguide)
  const title = member?.name ?? 'Congress member'
  const subtitle = member
    ? `${partyName(member.party)} · ${memberCitation(member)}`
  : 'Committee assignments on LibertyIQ'

  return renderOgImage({
    eyebrow: 'Congress roster',
    title,
    subtitle,
  })
}