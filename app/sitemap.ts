import type { MetadataRoute } from 'next'
import { getCommittees, getMembers } from '@/lib/committees/roster'
import { getAllTopicIds } from '@/lib/quiz-data'
import { topics } from '@/lib/types'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    {
      url: `${SITE_URL}/committees`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/libertyiq`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/debate-onepagers`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/presidents`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/hot-board`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.82,
    },
    {
      url: `${SITE_URL}/heritage-academy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/speaking-trainer`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ]

  const topicRoutes: MetadataRoute.Sitemap = topics.map((t) => ({
    url: `${SITE_URL}/topic/${t.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const quizRoutes: MetadataRoute.Sitemap = getAllTopicIds().map((topicId) => ({
    url: `${SITE_URL}/quiz/${topicId}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.65,
  }))

  const committeeRoutes: MetadataRoute.Sitemap = getCommittees().map((c) => ({
    url: `${SITE_URL}/committees/c/${c.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  const memberRoutes: MetadataRoute.Sitemap = getMembers().map((m) => ({
    url: `${SITE_URL}/committees/m/${m.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.55,
  }))

  return [...staticRoutes, ...topicRoutes, ...quizRoutes, ...committeeRoutes, ...memberRoutes]
}