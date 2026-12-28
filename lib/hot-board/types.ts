export const LIBERTY_IQ_ISSUES = [
  { id: 'pro-life', label: 'Pro-Life' },
  { id: 'illegal-immigration', label: 'Immigration' },
  { id: 'second-amendment', label: 'Second Amendment' },
  { id: 'marriage', label: 'Marriage' },
  { id: 'two-sexes', label: 'Two Sexes' },
  { id: 'pro-israel', label: 'Pro-Israel' },
  { id: 'national-security', label: 'National Security' },
  { id: 'anti-climate-alarmism', label: 'Climate' },
  { id: 'limited-government', label: 'Limited Government' },
  { id: 'anti-crt', label: 'Anti-CRT' },
  { id: 'crime-and-justice', label: 'Crime & Justice' },
  { id: 'role-of-the-military', label: 'Military' },
  { id: 'universal-healthcare', label: 'Healthcare' },
  { id: 'ai-governance', label: 'AI Governance' },
] as const

export type LibertyIqIssueId = (typeof LIBERTY_IQ_ISSUES)[number]['id']

export type IssueScore = {
  score: number
  note: string
}

export type SourceLink = {
  label: string
  url: string
}

export type WeekSignal = {
  kind: 'headline' | 'statement' | 'commentary' | 'trend'
  text: string
  source: SourceLink
}

export type HotBoardCandidate = {
  id: string
  name: string
  shortName: string
  role: string
  handle?: string
  xSearchUrl: string
  kalshiNomineePct: number
  pollShare: number | null
  pollNote: string
  xPosts: number
  headlineHeat: number
  weekMove: 'up' | 'down' | 'flat' | 'surge'
  weekSummary: string
  signals: WeekSignal[]
  issueScores: Record<LibertyIqIssueId, IssueScore>
}

export type RankedCandidate = HotBoardCandidate & {
  heat: number
  libertyIq: number
  rank: number
}

export type HotBoardSnapshot = {
  weekLabel: string
  compiledAt: string
  compiledAtLabel: string
  sourceNote: string
  methodology: string[]
  fieldNotes: string[]
  candidates: HotBoardCandidate[]
}
