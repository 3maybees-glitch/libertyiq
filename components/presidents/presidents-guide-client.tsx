'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowLeft, FileDown, Search, X } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  EraPartyCompositionChart,
  PartySystemsTimeline,
  PresidenciesByPartyChart,
} from '@/components/presidents/presidents-charts'
import {
  eras,
  partySystems,
  presidents,
  presidentSearchHaystack,
  uniquePartyChartKeys,
  type President,
} from '@/lib/presidents/data'
import { cn } from '@/lib/utils'

const PATRIOTIC_BAR =
  'linear-gradient(to right, #B22234 33%, #FFFFFF 33%, #FFFFFF 66%, #3C3B6E 66%)'

const badgeClass: Record<string, string> = {
  republican: 'bg-[#F8E8EA] text-[#8B2635] border-[#DFB5BC]',
  democratic: 'bg-[#E9EFF7] text-[#2B4775] border-[#B8CAE2]',
  demrep: 'bg-[#E6F2F1] text-[#205755] border-[#AED1CE]',
  whig: 'bg-[#FBF4E2] text-[#8A6406] border-[#E5CF97]',
  federalist: 'bg-[#E7EBF2] text-[#1B2A4A] border-[#B8C4D9]',
  nonpartisan: 'bg-[#EEF1F4] text-[#475569] border-[#CBD5E1]',
}

function toggleFilter<T>(current: T | null, next: T): T | null {
  return current === next ? null : next
}

export function PresidentsGuideClient() {
  const [query, setQuery] = useState('')
  const [partyFilter, setPartyFilter] = useState<string | null>(null)
  const [eraFilter, setEraFilter] = useState<string | null>(null)
  const [partySystemFilter, setPartySystemFilter] = useState<number | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return presidents.filter((p) => {
      if (partyFilter && p.partyChartKey !== partyFilter) return false
      if (eraFilter && p.eraId !== eraFilter) return false
      if (partySystemFilter != null && p.partySystem !== partySystemFilter) return false
      if (!q) return true
      return presidentSearchHaystack(p).includes(q)
    })
  }, [query, partyFilter, eraFilter, partySystemFilter])

  const hasFilters =
    Boolean(query.trim()) ||
    partyFilter != null ||
    eraFilter != null ||
    partySystemFilter != null

  const clearFilters = () => {
    setQuery('')
    setPartyFilter(null)
    setEraFilter(null)
    setPartySystemFilter(null)
  }

  return (
    <div className="min-h-screen">
      <div className="h-1.5 w-full" style={{ background: PATRIOTIC_BAR }} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to library
        </Link>

        <header className="mt-6 mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Civic reference
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              U.S. Presidencies (1789–2026)
            </h1>
            <p className="mt-3 text-foreground/85 leading-relaxed">
              Nonpartisan reference guide: all 47 presidencies (45 individuals), six historical party
              systems, era profiles, and two verifiable policy examples per administration—framed with
              Voteview DW-NOMINATE and Campbell party-system scholarship. No rankings or ideological
              scores.
            </p>
          </div>
          <Button asChild className="gap-2 font-semibold shrink-0 w-full sm:w-auto">
            <a href="/us-presidents-reference-guide.pdf" download>
              <FileDown className="h-4 w-4" />
              Download PDF
            </a>
          </Button>
        </header>

        <StatsGrid />

        <div className="mt-8 rounded-xl border border-border parchment-surface px-4 py-4 shadow-sm">
          <h2 className="font-serif text-lg font-bold text-foreground">
            Analytical framework &amp; neutrality
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            This guide draws on Keith Poole and Howard Rosenthal&apos;s{' '}
            <a
              href="https://voteview.com/about"
              className="text-accent font-medium hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Voteview DW-NOMINATE
            </a>{' '}
            project and historians of realignment including James E. Campbell (
            <em>Social Science History</em>). It avoids presidential rankings, numeric scores,
            best/worst comparisons, and anachronistic left–right labels on early republic leaders.
          </p>
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-2" aria-label="Interactive charts">
          <PresidenciesByPartyChart
            activeParty={partyFilter}
            onPartyClick={(party) => setPartyFilter((c) => toggleFilter(c, party))}
          />
          <EraPartyCompositionChart
            activeEra={eraFilter}
            onEraClick={(id) => setEraFilter((c) => toggleFilter(c, id))}
          />
          <div className="lg:col-span-2">
            <PartySystemsTimeline
              activePartySystem={partySystemFilter}
              onPartySystemClick={(id) => setPartySystemFilter((c) => toggleFilter(c, id))}
            />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="party-systems-table">
          <h2 id="party-systems-table" className="font-serif text-2xl font-bold text-foreground">
            Six historical party systems
          </h2>
          <p className="mt-2 text-sm text-foreground/80 max-w-3xl">
            Summary table from the printable guide. Select a row to filter the presidency directory.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full min-w-[640px] text-sm parchment-surface">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-3 py-3 font-semibold">Party system</th>
                  <th className="px-3 py-3 font-semibold">Major parties</th>
                  <th className="px-3 py-3 font-semibold">Primary policy cleavages</th>
                  <th className="px-3 py-3 font-semibold">Span</th>
                </tr>
              </thead>
              <tbody>
                {partySystems.map((row, index) => (
                  <tr
                    key={row.era}
                    className={cn(
                      'border-b border-border/80 cursor-pointer transition-colors hover:bg-primary/5',
                      partySystemFilter === index + 1 && 'bg-primary/10',
                    )}
                    onClick={() =>
                      setPartySystemFilter((c) => toggleFilter(c, index + 1))
                    }
                  >
                    <td className="px-3 py-3 align-top">
                      <span className="font-semibold text-foreground">{row.era}</span>
                      <span className="block text-xs text-muted-foreground">{row.years}</span>
                    </td>
                    <td className="px-3 py-3 align-top text-foreground/90">{row.parties}</td>
                    <td className="px-3 py-3 align-top text-muted-foreground">{row.divides}</td>
                    <td className="px-3 py-3 align-top text-xs text-muted-foreground whitespace-nowrap">
                      {row.presidencies}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="president-directory">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="president-directory" className="font-serif text-2xl font-bold text-foreground">
                Presidency directory
              </h2>
              <p className="mt-1 text-sm text-foreground/80">
                Showing {filtered.length} of {presidents.length} administrations
              </p>
            </div>
            {hasFilters && (
              <Button type="button" variant="outline" size="sm" className="gap-2" onClick={clearFilters}>
                <X className="h-4 w-4" />
                Clear filters
              </Button>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search names, parties, profiles, policy examples…"
                className="pl-9 bg-card"
                aria-label="Search presidencies"
              />
            </div>
            <Select
              value={partyFilter ?? 'all'}
              onValueChange={(v) => setPartyFilter(v === 'all' ? null : v)}
            >
              <SelectTrigger className="bg-card text-card-foreground">
                <SelectValue placeholder="Party" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All parties</SelectItem>
                {uniquePartyChartKeys.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={eraFilter ?? 'all'}
              onValueChange={(v) => setEraFilter(v === 'all' ? null : v)}
            >
              <SelectTrigger className="bg-card text-card-foreground">
                <SelectValue placeholder="Era" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All eras</SelectItem>
                {eras.map((e) => (
                  <SelectItem key={e.id} value={e.id}>
                    {e.subtitle}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {eras.map((era) => {
            const eraPresidents = filtered.filter((p) => p.eraId === era.id)
            if (eraPresidents.length === 0) return null
            return (
              <div key={era.id} className="mt-10">
                <div className="rounded-lg border border-border parchment-surface px-4 py-3 mb-4 shadow-sm">
                  <h3 className="font-serif text-xl font-bold text-primary">{era.title}</h3>
                  <p className="text-sm text-card-foreground mt-1 font-medium">{era.subtitle}</p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed max-w-3xl">
                    {era.context}
                  </p>
                </div>
                <Accordion type="multiple" className="space-y-2">
                  {eraPresidents.map((p) => (
                    <PresidentAccordion key={p.num} president={p} />
                  ))}
                </Accordion>
              </div>
            )
          })}

          {filtered.length === 0 && (
            <p className="mt-8 text-center text-muted-foreground">
              No presidencies match your filters.{' '}
              <button type="button" className="text-accent font-semibold underline" onClick={clearFilters}>
                Reset
              </button>
            </p>
          )}
        </section>

        <section className="mt-14 rounded-xl border border-border parchment-surface p-5 shadow-sm">
          <h2 className="font-serif text-lg font-bold text-foreground">Sources &amp; methodology</h2>
          <ul className="mt-3 space-y-3 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
            <li>
              <strong className="text-foreground">Voteview DW-NOMINATE (UCLA):</strong> spatial-voting
              methodology including the second dimension for slavery, regionalism, currency, and civil
              rights.
            </li>
            <li>
              <strong className="text-foreground">James E. Campbell</strong> — party realignment and
              electoral history (<em>Social Science History</em>).
            </li>
            <li>
              <strong className="text-foreground">White House releases (Dec. 2026):</strong> 119th
              Congress reconciliation and executive orders for the current term.
            </li>
            <li>
              <strong className="text-foreground">Ballotpedia News (Dec. 17, 2026):</strong>{' '}
              <em>Bipartisan American Affordability and Jobs Act of 2026</em>.
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Edition date: December 2026. Cleveland (#22 &amp; #24) and Trump (#45 &amp; #47) are listed as
            separate presidencies.
          </p>
        </section>
      </div>
    </div>
  )
}

function PresidentAccordion({ president: p }: { president: President }) {
  return (
    <AccordionItem
      value={`pres-${p.num}`}
      className="rounded-xl border border-border parchment-surface px-4 shadow-sm"
    >
      <AccordionTrigger className="hover:no-underline py-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-left w-full pr-2">
          <span className="font-mono text-sm font-bold text-primary shrink-0">#{p.num}</span>
          <span className="min-w-0 flex-1">
            <span className="font-semibold text-foreground block">{p.name}</span>
            <span className="text-xs text-muted-foreground">{p.years}</span>
          </span>
          <Badge variant="outline" className={cn('shrink-0 font-medium border', badgeClass[p.badge] ?? '')}>
            {p.party}
          </Badge>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 pt-0">
        <p className="text-sm text-muted-foreground leading-relaxed">{p.profile}</p>
        <h4 className="mt-4 text-xs font-bold uppercase tracking-widest text-foreground/70">
          Two policy examples
        </h4>
        <ol className="mt-2 space-y-3 list-none">
          {p.policies.map((pol, i) => (
            <li key={i} className="text-sm leading-relaxed">
              <span className="font-semibold text-foreground">{pol.title}:</span>{' '}
              <span className="text-muted-foreground">{pol.description}</span>
            </li>
          ))}
        </ol>
      </AccordionContent>
    </AccordionItem>
  )
}

function StatsGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {[
        { val: '47', lbl: 'Presidencies' },
        { val: '45', lbl: 'Individuals' },
        { val: '6', lbl: 'Party systems' },
        { val: '237', lbl: 'Years' },
      ].map((s) => (
        <div
          key={s.lbl}
          className="rounded-xl border border-border parchment-surface px-4 py-3 text-center shadow-sm"
        >
          <div className="text-2xl font-bold font-serif text-primary">{s.val}</div>
          <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{s.lbl}</div>
        </div>
      ))}
    </div>
  )
}