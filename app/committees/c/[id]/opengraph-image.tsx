import { renderOgImage } from '@/lib/og-shared'
import { chamberLabel, getCommittee } from '@/lib/committees/roster'

export const runtime = 'edge'
export const alt = 'Congressional committee — LibertyIQ'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

type Props = { params: Promise<{ id: string }> }

export default async function Image({ params }: Props) {
  const { id } = await params
  const committee = getCommittee(id)
  const title = committee ? committee.shortName : 'Committee'
  const subtitle = committee
    ? `${chamberLabel(committee.type)} · ${committee.name}`
    : '119th Congress roster on LibertyIQ'

  return renderOgImage({
    eyebrow: '119th Congress',
    title,
    subtitle,
  })
}