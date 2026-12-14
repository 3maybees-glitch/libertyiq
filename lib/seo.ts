import type { Metadata } from 'next'

export const SITE_URL = 'https://libertyiq.org'
export const SITE_NAME = 'LibertyIQ'

const TITLE_MAX = 60
const DESC_MIN = 70
const DESC_MAX = 160

/** Trim titles to ~30–60 characters for SERP snippets. */
export function seoTitle(title: string): string {
  const trimmed = title.trim()
  if (trimmed.length <= TITLE_MAX) return trimmed
  const cut = trimmed.slice(0, TITLE_MAX - 1).replace(/\s+\S*$/, '')
  return cut.endsWith('…') ? cut : `${cut}…`
}

/** Clamp meta descriptions to ~70–160 characters. */
export function seoDescription(description: string): string {
  let text = description.replace(/\s+/g, ' ').trim()
  if (text.length > DESC_MAX) {
    text = text.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, '') + '…'
  }
  if (text.length < DESC_MIN && text.length > 0) {
    return text
  }
  return text
}

export function absoluteUrl(path: string): string {
  if (path === '/' || path === '') return SITE_URL
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

type PageSeoOptions = {
  path: string
  title: string
  description: string
  /** Path to OG image (relative or absolute). Omit to use default site image. */
  ogImage?: string
  ogImageAlt?: string
  robots?: Metadata['robots']
  openGraphType?: 'website' | 'profile'
}

/** Self-referencing canonical + matching openGraph.url for apex host. */
export function pageMetadata({
  path,
  title,
  description,
  ogImage = '/og-image.png',
  ogImageAlt,
  robots,
  openGraphType = 'website',
}: PageSeoOptions): Metadata {
  const canonicalPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
  const url = absoluteUrl(canonicalPath)
  const finalTitle = seoTitle(title)
  const finalDescription = seoDescription(description)
  const imageUrl = ogImage.startsWith('http') ? ogImage : ogImage

  return {
    title: finalTitle,
    description: finalDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: openGraphType,
      locale: 'en_US',
      url,
      siteName: SITE_NAME,
      title: finalTitle,
      description: finalDescription,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt ?? finalTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDescription,
      images: [imageUrl],
    },
    ...(robots ? { robots } : {}),
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function organizationAndWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl('/libertyiq-logo.png'),
        },
        description:
          'A Christian-conservative civic library of arguments, quizzes, and debate resources on issues that shape American life.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  }
}

export function personJsonLd({
  name,
  url,
  description,
  jobTitle,
}: {
  name: string
  url: string
  description?: string
  jobTitle?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    url,
    ...(description ? { description } : {}),
    ...(jobTitle ? { jobTitle } : {}),
    worksFor: {
      '@type': 'Organization',
      name: 'United States Congress',
    },
  }
}