import {
  LIBERTY_IQ_ISSUES,
  type HotBoardCandidate,
  type RankedCandidate,
} from '@/lib/hot-board/types'

const MARKET_LEADER_PCT = 32
const VOLUME_LEADER_POSTS = 6334
const POLL_LEADER_SHARE = 38

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value))
}

export function libertyIqScore(candidate: HotBoardCandidate): number {
  const total = LIBERTY_IQ_ISSUES.reduce(
    (sum, issue) => sum + candidate.issueScores[issue.id].score,
    0,
  )
  return Math.round(total / LIBERTY_IQ_ISSUES.length)
}

export function heatScore(candidate: HotBoardCandidate): number {
  const market = clamp((candidate.kalshiNomineePct / MARKET_LEADER_PCT) * 100)
  const volume = clamp(
    (Math.log10(Math.max(candidate.xPosts, 1)) / Math.log10(VOLUME_LEADER_POSTS)) * 100,
  )
  const headline = clamp(candidate.headlineHeat)
  const poll =
    candidate.pollShare != null
      ? clamp((candidate.pollShare / POLL_LEADER_SHARE) * 100)
      : clamp((candidate.kalshiNomineePct / MARKET_LEADER_PCT) * 40)

  return Math.round(0.35 * market + 0.3 * volume + 0.2 * headline + 0.15 * poll)
}

export function rankCandidates(candidates: HotBoardCandidate[]): RankedCandidate[] {
  return candidates
    .map((candidate) => ({
      ...candidate,
      heat: heatScore(candidate),
      libertyIq: libertyIqScore(candidate),
      rank: 0,
    }))
    .sort((a, b) => b.heat - a.heat || b.libertyIq - a.libertyIq || a.name.localeCompare(b.name))
    .map((candidate, index) => ({ ...candidate, rank: index + 1 }))
}

export function sortRanked(
  ranked: RankedCandidate[],
  mode: 'heat' | 'libertyIq' | 'odds',
): RankedCandidate[] {
  const copy = [...ranked]
  if (mode === 'libertyIq') {
    copy.sort((a, b) => b.libertyIq - a.libertyIq || b.heat - a.heat)
  } else if (mode === 'odds') {
    copy.sort((a, b) => b.kalshiNomineePct - a.kalshiNomineePct || b.heat - a.heat)
  } else {
    copy.sort((a, b) => a.rank - b.rank)
  }
  return copy
}
