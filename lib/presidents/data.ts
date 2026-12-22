import presidentsBundle from '@/data/us-presidents.json'

export type PolicyExample = {
  title: string
  description: string
}

export type President = {
  num: number
  name: string
  years: string
  party: string
  badge: string
  profile: string
  policies: PolicyExample[]
  eraId: 'era1' | 'era2' | 'era3'
  partyChartKey: string
  partySystem: number
}

export type PartySystemRow = {
  era: string
  years: string
  parties: string
  divides: string
  presidencies: string
}

export type EraMeta = {
  id: 'era1' | 'era2' | 'era3'
  title: string
  subtitle: string
  context: string
}

export const {
  presidents,
  partySystems,
  eras,
  partyCounts,
  eraPartyComposition,
} = presidentsBundle as {
  presidents: President[]
  partySystems: PartySystemRow[]
  eras: EraMeta[]
  partyCounts: Record<string, number>
  eraPartyComposition: Record<'era1' | 'era2' | 'era3', Record<string, number>>
}

export const PARTY_CHART_COLORS: Record<string, string> = {
  Republican: '#8B2635',
  Democratic: '#2B4775',
  'Democratic-Republican': '#205755',
  Whig: '#8A6406',
  Federalist: '#1B2A4A',
  'Nonpartisan / National Union': '#475569',
}

export const PARTY_SYSTEM_SPANS = [
  { id: 1, label: 'First', full: 'First Party System', start: 1789, end: 1824 },
  { id: 2, label: 'Second', full: 'Second Party System', start: 1828, end: 1854 },
  { id: 3, label: 'Third', full: 'Third Party System', start: 1854, end: 1896 },
  { id: 4, label: 'Fourth', full: 'Fourth Party System', start: 1896, end: 1932 },
  { id: 5, label: 'Fifth', full: 'Fifth Party System', start: 1932, end: 1968 },
  { id: 6, label: 'Sixth', full: 'Sixth Party System', start: 1968, end: 2026 },
] as const

export function presidentSearchHaystack(p: President): string {
  const policyText = p.policies.map((x) => `${x.title} ${x.description}`).join(' ')
  return [p.name, p.party, p.years, p.profile, policyText].join(' ').toLowerCase()
}

export const uniquePartyChartKeys = Object.keys(partyCounts).sort(
  (a, b) => partyCounts[b]! - partyCounts[a]!,
)