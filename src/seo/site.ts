import { CONTENT, SERVICE_SLUGS } from '../content/services'

export const SITE_URL = 'https://timebusinessgroup.org'
export const ORG_ID = `${SITE_URL}/#organization`

export type PageMeta = {
  title: string
  description: string
  /** Path without trailing slash; '/' for the homepage. */
  path: string
  /** Page-specific JSON-LD (the Organization block lives in index.html). */
  jsonLd: Record<string, unknown>[]
  noindex?: boolean
}

type Crumb = { name: string; path: string }

function breadcrumbs(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`,
    })),
  }
}

function webPage(type: string, path: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
  }
}

const STATIC: Record<string, Omit<PageMeta, 'path' | 'jsonLd'> & { type: string; crumbs?: Crumb[] }> = {
  '/': {
    title: 'Time Business Group | AI Automation, Website Development & Media Production in Dubai',
    description:
      'Time Business Group (TBG) is a Dubai software, AI and media company: AI automation, website and web app development, and video and media production under one roof since 2010.',
    type: 'WebPage',
  },
  '/about': {
    title: 'About Time Business Group | Software, AI & Media Company in Dubai Since 2010',
    description:
      'Time Business Group was founded in 2010 and works from Dubai with teams across Asia and the USA. Meet the company behind our AI automation, websites and media production.',
    type: 'AboutPage',
    crumbs: [{ name: 'About', path: '/about' }],
  },
  '/services': {
    title: 'Services | AI Automation, Websites & Media Production in Dubai | TBG',
    description:
      'All Time Business Group services in one place: AI automation and agents, website and web app development, mobile apps, and video, CGI and social media production in Dubai.',
    type: 'CollectionPage',
    crumbs: [{ name: 'Services', path: '/services' }],
  },
  '/contact': {
    title: 'Contact Time Business Group | Dubai Office, Phone & WhatsApp',
    description:
      'Contact Time Business Group in Dubai: Single Business Tower, Sheikh Zayed Road. Call +971 52 569 0062 or WhatsApp +971 55 584 5567 to start a project.',
    type: 'ContactPage',
    crumbs: [{ name: 'Contact', path: '/contact' }],
  },
  '/careers': {
    title: 'Careers at Time Business Group | Engineering, Editing & Creative Jobs in Dubai',
    description:
      'Join Time Business Group: open roles for engineers, video editors and creatives building AI pipelines, software and media in Dubai and remotely.',
    type: 'WebPage',
    crumbs: [{ name: 'Careers', path: '/careers' }],
  },
}

const NOT_FOUND: PageMeta = {
  title: 'Page not found | Time Business Group',
  description: 'The page you are looking for does not exist. Explore our AI automation, website development and media production services.',
  path: '/404',
  jsonLd: [],
  noindex: true,
}

function servicePath(slug: string) {
  return `/services/${slug}`
}

/** Every route that is pre-rendered to static HTML and listed in the sitemap. */
export const PRERENDER_PATHS: string[] = [
  '/',
  '/about',
  '/services',
  ...SERVICE_SLUGS.map(servicePath),
  '/contact',
  '/careers',
]

export function normalizePath(pathname: string) {
  const p = pathname.replace(/\/+$/, '')
  return p === '' ? '/' : p
}

export function getPageMeta(pathname: string): PageMeta {
  const path = normalizePath(pathname)

  const st = STATIC[path]
  if (st) {
    const jsonLd: Record<string, unknown>[] = [webPage(st.type, path, st.title, st.description)]
    if (path === '/') {
      jsonLd.unshift({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Time Business Group',
        alternateName: 'TBG',
        publisher: { '@id': ORG_ID },
        inLanguage: 'en',
      })
    }
    if (st.crumbs) jsonLd.push(breadcrumbs(st.crumbs))
    return { title: st.title, description: st.description, path, jsonLd }
  }

  const m = path.match(/^\/services\/([a-z-]+)$/)
  const c = m ? CONTENT[m[1]] : undefined
  if (m && c) {
    return {
      title: c.seoTitle,
      description: c.seoDescription,
      path,
      jsonLd: [
        webPage('WebPage', path, c.seoTitle, c.seoDescription),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE_URL}${path}#service`,
          name: c.name,
          serviceType: c.serviceType,
          description: c.description,
          url: `${SITE_URL}${path}`,
          provider: { '@id': ORG_ID },
          areaServed: [
            { '@type': 'City', name: 'Dubai' },
            { '@type': 'Country', name: 'United Arab Emirates' },
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: c.name,
            itemListElement: c.blocks.map((b) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: b.title, description: b.description },
            })),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: c.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        breadcrumbs([
          { name: 'Services', path: '/services' },
          { name: c.name, path },
        ]),
      ],
    }
  }

  return NOT_FOUND
}
