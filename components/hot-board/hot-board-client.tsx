'use client'

import Link from 'next/link'
import { useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Flame,
  Minus,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { HOT_BOARD_SNAPSHOT, LIBERTY_IQ_ISSUES, rankCandidates, sortRanked } from '@/lib/hot-board'
import type { RankedCandidate } from '@/lib/hot-board'
import { cn } from '@/lib/utils'

const PATRIOTIC_BAR =
  'linear-gradient(to right, #B22234 33%, #FFFFFF 33%, #FFFFFF 66%, #3C3B6E 66%)'

type SortMode = 'heat' | 'libertyIq' | 'odds'

function MoveIcon({ move }: { move: RankedCandidate['weekMove'] }) {
  if (move === 'surge' || move === 'up') {
    return <TrendingUp className="size-3.5" aria-hidden />
  }
  if (move === 'down') {
    return <TrendingDown className="size-3.5" aria-hidden />
  }
  return <Minus className="size-3.5" aria-hidden />
}

function moveLabel(move: RankedCandidate['weekMove']): string {
  if (move === 'surge') return 'Surge'
  if (move === 'up') return 'Rising'
  if (move === 'down') return 'Cooling'
  return 'Holding'
}

function formatPosts(count: number): string {
  return count.toLocaleString('en-US')
}

export function HotBoardClient() {
  const ranked = useMemo(() => rankCandidates(HOT_BOARD_SNAPSHOT.candidates), [])
  const [sortMode, setSortMode] = useState<SortMode>('heat')
  const [selectedId, setSelectedId] = useState(ranked[0]?.id ?? '')
  const dossierRef = useRef<HTMLElement>(null)

  const visible = useMemo(() => sortRanked(ranked, sortMode), [ranked, sortMode])
  const selected = ranked.find((candidate) => candidate.id === selectedId) ?? ranked[0]
  const leader = ranked[0]

  const selectCandidate = (id: string) => {
    setSelectedId(id)
    requestAnimationFrame(() => {
      dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="min-h-screen">
      <div className="h-1.5 w-full" style={{ background: PATRIOTIC_BAR }} />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to library
        </Link>

        <header className="mt-6 mb-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
              Week of {HOT_BOARD_SNAPSHOT.weekLabel}
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Presidential Hot Board
            </h1>
            <p className="mt-3 max-w-2xl text-foreground/85 leading-relaxed">
              A mock ranking of projected 2028 GOP nominees, built from this week’s X trends,
              headlines, public statements, and commentary. Each name also carries a Liberty IQ
              score across the 14 library issues.
            </p>
          </div>
          {leader ? (
            <div className="hot-board-leader rounded-2xl border border-[#c4a15a]/40 px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e8c97a]">
                Hottest this week
              </p>
              <p className="mt-1 font-serif text-2xl font-bold text-[#f7f1e4]">{leader.name}</p>
              <p className="mt-1 text-sm text-[#f7f1e4]/80">
                Heat {leader.heat} · Liberty IQ {leader.libertyIq} · Kalshi {leader.kalshiNomineePct}%
              </p>
            </div>
          ) : null}
        </header>

        <section className="hot-board-tote overflow-hidden rounded-2xl border border-[#8a7040]/50 shadow-xl">
          <div className="flex flex-col gap-3 border-b border-[#8a7040]/40 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e8c97a]">
                2028 GOP tote
              </p>
              <p className="text-sm text-[#f3ead7]/75">
                Compiled {HOT_BOARD_SNAPSHOT.compiledAtLabel} from X search
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['heat', 'Heat'],
                  ['libertyIq', 'Liberty IQ'],
                  ['odds', 'Market odds'],
                ] as const
              ).map(([mode, label]) => (
                <Button
                  key={mode}
                  type="button"
                  size="sm"
                  variant={sortMode === mode ? 'default' : 'outline'}
                  className={cn(
                    'font-semibold',
                    sortMode === mode
                      ? 'bg-[#b22234] text-white hover:bg-[#b22234]/90'
                      : 'border-[#c4a15a]/40 bg-transparent text-[#f3ead7] hover:bg-white/10 hover:text-white',
                  )}
                  onClick={() => setSortMode(mode)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="hidden grid-cols-[3.5rem_1fr_5.5rem_6.5rem_5.5rem_5rem] gap-3 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e8c97a]/80 md:grid">
            <span>Rank</span>
            <span>Nominee</span>
            <span className="text-right">Heat</span>
            <span className="text-right">Liberty IQ</span>
            <span className="text-right">Odds</span>
            <span className="text-right">X posts</span>
          </div>

          <ol className="divide-y divide-[#8a7040]/30">
            {visible.map((candidate, index) => {
              const active = candidate.id === selected?.id
              const displayRank = sortMode === 'heat' ? candidate.rank : index + 1
              return (
                <li key={candidate.id}>
                  <button
                    type="button"
                    onClick={() => selectCandidate(candidate.id)}
                    className={cn(
                      'grid w-full grid-cols-[3rem_1fr] gap-3 px-4 py-3 text-left transition-colors md:grid-cols-[3.5rem_1fr_5.5rem_6.5rem_5.5rem_5rem] md:items-center md:px-5',
                      active ? 'bg-[#c4a15a]/15' : 'hover:bg-white/5',
                    )}
                  >
                    <span className="font-mono text-2xl font-bold tabular-nums text-[#e8c97a]">
                      {String(displayRank).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-lg font-bold text-[#f7f1e4]">
                          {candidate.name}
                        </span>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                            candidate.weekMove === 'surge'
                              ? 'bg-[#b22234] text-white'
                              : 'bg-white/10 text-[#f3ead7]',
                          )}
                        >
                          <MoveIcon move={candidate.weekMove} />
                          {moveLabel(candidate.weekMove)}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-xs text-[#f3ead7]/65">{candidate.role}</span>
                      <span className="mt-2 flex flex-wrap gap-3 text-xs text-[#f3ead7]/80 md:hidden">
                        <span>Heat {candidate.heat}</span>
                        <span>Liberty IQ {candidate.libertyIq}</span>
                        <span>Odds {candidate.kalshiNomineePct}%</span>
                        <span>{formatPosts(candidate.xPosts)} posts</span>
                      </span>
                    </span>
                    <span className="hidden text-right font-mono text-xl font-bold tabular-nums text-[#f0b429] md:block">
                      {candidate.heat}
                    </span>
                    <span className="hidden text-right font-mono text-xl font-bold tabular-nums text-[#f7f1e4] md:block">
                      {candidate.libertyIq}
                    </span>
                    <span className="hidden text-right font-mono text-sm tabular-nums text-[#f3ead7]/85 md:block">
                      {candidate.kalshiNomineePct}%
                    </span>
                    <span className="hidden text-right font-mono text-sm tabular-nums text-[#f3ead7]/85 md:block">
                      {formatPosts(candidate.xPosts)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>

        {selected ? (
          <section
            ref={dossierRef}
            className="mt-8 grid scroll-mt-6 gap-6 lg:grid-cols-[1.15fr_0.85fr]"
            aria-live="polite"
          >
            <article className="parchment-surface rounded-2xl border border-border p-5 shadow-md sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                    Rank {selected.rank} · {moveLabel(selected.weekMove)}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-bold text-card-foreground">
                    {selected.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{selected.role}</p>
                </div>
                <div className="flex gap-2">
                  <div className="rounded-xl border border-border bg-white/70 px-3 py-2 text-center">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Heat
                    </p>
                    <p className="font-mono text-2xl font-bold text-primary">{selected.heat}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-white/70 px-3 py-2 text-center">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Liberty IQ
                    </p>
                    <p className="font-mono text-2xl font-bold text-secondary">{selected.libertyIq}</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-card-foreground leading-relaxed">{selected.weekSummary}</p>
              <p className="mt-2 text-sm text-muted-foreground">{selected.pollNote}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild className="gap-2 font-semibold">
                  <a href={selected.xSearchUrl} target="_blank" rel="noopener noreferrer">
                    <Search className="size-4" aria-hidden />
                    Search X
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
                {selected.handle ? (
                  <Button
                    asChild
                    variant="outline"
                    className="gap-2 border-border bg-white font-semibold text-card-foreground hover:bg-muted hover:text-card-foreground"
                  >
                    <a
                      href={`https://x.com/${selected.handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @{selected.handle}
                    </a>
                  </Button>
                ) : null}
              </div>

              <h3 className="mt-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                This week on X
              </h3>
              <ul className="mt-3 space-y-3">
                {selected.signals.map((signal) => (
                  <li
                    key={`${selected.id}-${signal.source.url}-${signal.text.slice(0, 24)}`}
                    className="rounded-xl border border-border/80 bg-white/60 px-4 py-3"
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="capitalize">
                        {signal.kind}
                      </Badge>
                      <a
                        href={signal.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        {signal.source.label}
                      </a>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-card-foreground">{signal.text}</p>
                  </li>
                ))}
              </ul>
            </article>

            <aside className="parchment-surface rounded-2xl border border-border p-5 shadow-md sm:p-6">
              <div className="flex items-center gap-2">
                <Flame className="size-4 text-primary" aria-hidden />
                <h3 className="font-serif text-xl font-bold text-card-foreground">
                  Liberty IQ breakdown
                </h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Average of 14 LibertyIQ issues. Higher means closer to the library’s
                Christian-conservative case.
              </p>
              <ul className="mt-4 space-y-3">
                {LIBERTY_IQ_ISSUES.map((issue) => {
                  const item = selected.issueScores[issue.id]
                  return (
                    <li key={issue.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold text-card-foreground">
                          {issue.label}
                        </span>
                        <span className="font-mono text-sm font-bold tabular-nums text-secondary">
                          {item.score}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#e4dccb]">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.note}</p>
                    </li>
                  )
                })}
              </ul>
            </aside>
          </section>
        ) : null}

        <section className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-5">
            <h2 className="font-serif text-xl font-bold text-foreground">How the board is scored</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/85">
              {HOT_BOARD_SNAPSHOT.methodology.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-5">
            <h2 className="font-serif text-xl font-bold text-foreground">This week’s field notes</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/85">
              {HOT_BOARD_SNAPSHOT.fieldNotes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <p className="mt-8 text-center text-xs leading-relaxed text-foreground/60">
          {HOT_BOARD_SNAPSHOT.sourceNote}
        </p>
      </div>
    </div>
  )
}
