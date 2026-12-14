import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

const brand = {
  navy: '#1e2a45',
  navyDeep: '#151d32',
  crimson: '#B22234',
  cream: '#f4efe6',
  accent: '#c9a227',
}

export function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle?: string
}) {
  const displayTitle = title.length > 72 ? `${title.slice(0, 70)}…` : title
  const displaySubtitle =
    subtitle && subtitle.length > 120 ? `${subtitle.slice(0, 118)}…` : subtitle

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: `linear-gradient(135deg, ${brand.navyDeep} 0%, ${brand.navy} 55%, #243553 100%)`,
          color: brand.cream,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              width: 12,
              height: 12,
              borderRadius: 999,
              background: brand.crimson,
            }}
          />
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#e8dcc8',
            }}
          >
            {eyebrow}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1000 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            {displayTitle}
          </div>
          {displaySubtitle ? (
            <div
              style={{
                display: 'flex',
                fontSize: 28,
                lineHeight: 1.35,
                color: '#d4cfc4',
                maxWidth: 920,
              }}
            >
              {displaySubtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 36, fontWeight: 800 }}>
            <span>Liberty</span>
            <span style={{ color: brand.accent }}>IQ</span>
          </div>
          <div
            style={{
              display: 'flex',
              height: 6,
              width: 280,
              borderRadius: 4,
              background: `linear-gradient(90deg, ${brand.crimson} 33%, #fff 33%, #fff 66%, #3C3B6E 66%)`,
            }}
          />
        </div>
      </div>
    ),
    { ...ogSize },
  )
}