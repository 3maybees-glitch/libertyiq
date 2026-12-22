'use client'

import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  PARTY_CHART_COLORS,
  PARTY_SYSTEM_SPANS,
  eraPartyComposition,
  partyCounts,
} from '@/lib/presidents/data'
import { cn } from '@/lib/utils'

const partyBarConfig = Object.fromEntries(
  Object.entries(PARTY_CHART_COLORS).map(([key, color]) => [
    key.replace(/\s+/g, '_'),
    { label: key, color },
  ]),
) satisfies ChartConfig

const partyBarData = Object.entries(partyCounts)
  .map(([party, count]) => ({
    party,
    count,
    key: party.replace(/\s+/g, '_'),
  }))
  .sort((a, b) => b.count - a.count)

const eraLabels: Record<string, string> = {
  era1: 'Era I (#1–16)',
  era2: 'Era II (#17–32)',
  era3: 'Era III (#33–47)',
}

type FilterProps = {
  activeParty?: string | null
  activeEra?: string | null
  activePartySystem?: number | null
  onPartyClick?: (party: string) => void
  onEraClick?: (eraId: string) => void
  onPartySystemClick?: (id: number) => void
}

export function PresidenciesByPartyChart({
  activeParty,
  onPartyClick,
}: FilterProps) {
  return (
    <figure className="rounded-xl border border-border parchment-surface p-4 shadow-sm">
      <figcaption className="font-serif text-lg font-bold text-primary mb-1">
        Presidencies by party affiliation
      </figcaption>
      <p className="text-xs text-card-foreground/80 mb-3 leading-relaxed">
        All 47 presidencies (1789–2026). Non-consecutive terms count separately for Cleveland and Trump.
      </p>
      <ChartContainer config={partyBarConfig} className="h-[280px] w-full">
        <BarChart data={partyBarData} layout="vertical" margin={{ left: 8, right: 16 }}>
          <CartesianGrid horizontal={false} strokeDasharray="3 3" />
          <YAxis
            type="category"
            dataKey="party"
            width={118}
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar
            dataKey="count"
            radius={4}
            cursor="pointer"
            onClick={(data) => {
              const row = data as { party?: string }
              if (row.party && onPartyClick) onPartyClick(row.party)
            }}
          >
            {partyBarData.map((entry) => (
              <Cell
                key={entry.party}
                fill={PARTY_CHART_COLORS[entry.party] ?? '#64748b'}
                opacity={activeParty && activeParty !== entry.party ? 0.35 : 1}
                stroke={activeParty === entry.party ? '#1B2A4A' : undefined}
                strokeWidth={activeParty === entry.party ? 2 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
      <p className="text-[11px] text-muted-foreground mt-2">Tap a bar to filter the presidency list.</p>
    </figure>
  )
}

export function EraPartyCompositionChart({ activeEra, onEraClick }: FilterProps) {
  const stackedKeys = useMemo(() => {
    const keys = new Set<string>()
    for (const era of Object.values(eraPartyComposition)) {
      Object.keys(era).forEach((k) => keys.add(k))
    }
    return Array.from(keys).sort(
      (a, b) => (partyCounts[b] ?? 0) - (partyCounts[a] ?? 0),
    )
  }, [])

  const data = (['era1', 'era2', 'era3'] as const).map((eraId) => {
    const row: Record<string, number | string> = {
      eraId,
      era: eraLabels[eraId],
    }
    for (const key of stackedKeys) {
      row[key.replace(/\s+/g, '_')] = eraPartyComposition[eraId][key] ?? 0
    }
    return row
  })

  const stackConfig = Object.fromEntries(
    stackedKeys.map((key) => [
      key.replace(/\s+/g, '_'),
      { label: key, color: PARTY_CHART_COLORS[key] ?? '#64748b' },
    ]),
  ) satisfies ChartConfig

  return (
    <figure className="rounded-xl border border-border parchment-surface p-4 shadow-sm">
      <figcaption className="font-serif text-lg font-bold text-primary mb-1">
        Party composition by historical era
      </figcaption>
      <p className="text-xs text-card-foreground/80 mb-3 leading-relaxed">
        Era I (six party labels) through Era III near-parity between modern Republicans and Democrats.
      </p>
      <ChartContainer config={stackConfig} className="h-[280px] w-full">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="era" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {stackedKeys.map((key) => (
            <Bar
              key={key}
              dataKey={key.replace(/\s+/g, '_')}
              stackId="era"
              fill={PARTY_CHART_COLORS[key] ?? '#64748b'}
              radius={key === stackedKeys[stackedKeys.length - 1] ? [4, 4, 0, 0] : [0, 0, 0, 0]}
              cursor="pointer"
              onClick={(barData) => {
                const payload = barData as { eraId?: string }
                if (payload.eraId && onEraClick) onEraClick(payload.eraId)
              }}
            />
          ))}
        </BarChart>
      </ChartContainer>
      <p className="text-[11px] text-muted-foreground mt-2">Tap a column to filter by era.</p>
    </figure>
  )
}

export function PartySystemsTimeline({
  activePartySystem,
  onPartySystemClick,
}: FilterProps) {
  const totalYears = 2026 - 1789

  return (
    <figure className="rounded-xl border border-border parchment-surface p-4 shadow-sm">
      <figcaption className="font-serif text-lg font-bold text-primary mb-1">
        Six U.S. party systems (1789–2026)
      </figcaption>
      <p className="text-xs text-card-foreground/80 mb-4 leading-relaxed">
        Chronological spans after James E. Campbell and party-system historiography. Tap a segment to filter presidencies.
      </p>
      <div className="relative h-12 rounded-lg overflow-hidden border border-border/80 bg-muted/40">
        {PARTY_SYSTEM_SPANS.map((span, index) => {
          const widthPct = ((span.end - span.start) / totalYears) * 100
          const leftPct = ((span.start - 1789) / totalYears) * 100
          const active = activePartySystem === span.id
          const hues = ['#1B2A4A', '#2B4775', '#8B2635', '#3C3B6E', '#205755', '#8A6406']
          return (
            <button
              key={span.id}
              type="button"
              title={`${span.full} (${span.start}–${span.end})`}
              onClick={() => onPartySystemClick?.(span.id)}
              className={cn(
                'absolute top-0 bottom-0 text-[10px] sm:text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active && 'ring-2 ring-primary ring-inset z-10',
                !active && activePartySystem != null && 'opacity-40',
              )}
              style={{
                left: `${leftPct}%`,
                width: `${widthPct}%`,
                backgroundColor: hues[index % hues.length],
                borderRight: index < 5 ? '1px solid rgba(255,255,255,0.25)' : undefined,
              }}
            >
              <span className="sr-only">{span.full}</span>
              <span className="hidden sm:inline px-1 truncate">{span.label}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-3 flex justify-between text-[10px] text-muted-foreground font-mono">
        <span>1789</span>
        <span>2026</span>
      </div>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {PARTY_SYSTEM_SPANS.map((span) => (
            <li key={span.id}>
              <button
                type="button"
                onClick={() => onPartySystemClick?.(span.id)}
                className={cn(
                  'w-full text-left rounded-lg border px-3 py-2 text-sm transition-colors',
                  activePartySystem === span.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border/80 hover:border-primary/40',
                )}
              >
                <span className="font-semibold text-foreground">{span.full}</span>
                <span className="block text-xs text-muted-foreground mt-0.5">
                  {span.start}–{span.end}
                </span>
              </button>
            </li>
        ))}
      </ul>
    </figure>
  )
}