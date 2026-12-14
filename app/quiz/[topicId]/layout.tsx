import type { Metadata } from 'next'
import { getQuizByTopicId, getAllTopicIds } from '@/lib/quiz-data'
import { pageMetadata } from '@/lib/seo'

type Props = {
  children: React.ReactNode
  params: Promise<{ topicId: string }>
}

export function generateStaticParams() {
  return getAllTopicIds().map((topicId) => ({ topicId }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topicId } = await params
  const quiz = getQuizByTopicId(topicId)
  if (!quiz) return { title: 'Quiz not found | LibertyIQ' }

  return pageMetadata({
    path: `/quiz/${topicId}`,
    title: `${quiz.topicTitle} Quiz | LibertyIQ`,
    description: `Free easy quiz plus unlockable medium and hard levels on ${quiz.topicTitle}. Practice conservative arguments and earn your LibertyIQ rank.`,
  })
}

export default function QuizLayout({ children }: Props) {
  return children
}