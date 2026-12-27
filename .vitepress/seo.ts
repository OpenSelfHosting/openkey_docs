import { readFile } from 'node:fs/promises'
import type { HeadConfig, PageData, TransformContext } from 'vitepress'

export const SITE_ORIGIN = 'https://openkey.openselfhosting.com'
export const SITE_NAME = 'OpenKey'
export const ORG_NAME = 'OpenSelfHosting'
export const ORG_URL = 'https://openselfhosting.com'
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/openkey-og.png`
export const LOGO_URL = `${SITE_ORIGIN}/logo.png`

export const LOCALE_PREFIXES = ['ar', 'bn', 'es', 'fr', 'hi', 'pt', 'ru', 'ur', 'zh'] as const

export const LOCALE_FALLBACK_DESCRIPTIONS: Record<string, string> = {
  en: 'Self-hosted, end-to-end encrypted password manager. The server stores ciphertext only.',
  ar: 'مدير كلمات مرور مستضاف ذاتياً ومشفّر من طرف إلى طرف. الخادم يخزّن النص المشفّر فقط.',
  zh: '自托管、端到端加密的密码管理器。服务器只存储密文。',
  es: 'Gestor de contraseñas autoalojado y cifrado de extremo a extremo. El servidor solo guarda cifrado.',
  fr: 'Gestionnaire de mots de passe auto-hébergé et chiffré de bout en bout. Le serveur ne stocke que du chiffrement.',
  hi: 'सेल्फ-होस्टेड, एंड-टू-एंड एन्क्रिप्टेड पासवर्ड मैनेजर। सर्वर केवल सिफरटेक्स्ट रखता है।',
  bn: 'সেল্ফ-হোস্টেড, এন্ড-টু-এন্ড এনক্রিপ্টেড পাসওয়ার্ড ম্যানেজার। সার্ভার শুধু সিফারটেক্সট রাখে।',
  pt: 'Gerenciador de senhas auto-hospedado e criptografado de ponta a ponta. O servidor guarda apenas texto cifrado.',
  ru: 'Самостоятельно размещаемый менеджер паролей с сквозным шифрованием. Сервер хранит только шифротекст.',
  ur: 'خود میزبان، سرے سے سرے تک مرموز پاس ورڈ مینیجر۔ سرور صرف سائفر ٹیکسٹ محفوظ رکھتا ہے۔',
}

const NOINDEX_PATHS = new Set(['BRAND_ASSETS.md', 'guide/download/thanks.md'])

type JsonLd = Record<string, unknown>

export function isNoindexPath(relativePath: string): boolean {
  return NOINDEX_PATHS.has(relativePath) || NOINDEX_PATHS.has(pathWithoutLocale(relativePath))
}

export function localeFromRelativePath(relativePath: string): string {
  const first = relativePath.split('/')[0] ?? ''
  return (LOCALE_PREFIXES as readonly string[]).includes(first) ? first : 'en'
}

export function pathWithoutLocale(relativePath: string): string {
  const locale = localeFromRelativePath(relativePath)
  if (locale === 'en') return relativePath
  return relativePath.slice(locale.length + 1)
}

export function publicPathFromRelative(relativePath: string): string {
  const clean = relativePath.replace(/\\/g, '/')
  if (clean === 'index.md') return '/'
  if (clean.endsWith('/index.md')) return `/${clean.slice(0, -'index.md'.length)}`
  return `/${clean.replace(/\.md$/, '')}`
}

export function absoluteUrl(relativePath: string): string {
  return `${SITE_ORIGIN}${publicPathFromRelative(relativePath)}`
}

export function englishRelativePath(relativePath: string): string {
  return pathWithoutLocale(relativePath)
}

export function localizedRelativePath(englishPath: string, locale: string): string {
  if (locale === 'en') return englishPath
  if (englishPath === 'index.md') return `${locale}/index.md`
  return `${locale}/${englishPath}`
}

export function hreflangLinks(relativePath: string): HeadConfig[] {
  if (isNoindexPath(relativePath)) {
    return []
  }
  const englishPath = englishRelativePath(relativePath)
  const links: HeadConfig[] = [
    ['link', { rel: 'alternate', hreflang: 'en', href: absoluteUrl(englishPath) }],
    ...LOCALE_PREFIXES.map(
      (locale) =>
        [
          'link',
          {
            rel: 'alternate',
            hreflang: locale,
            href: absoluteUrl(localizedRelativePath(englishPath, locale)),
          },
        ] as HeadConfig,
    ),
    ['link', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(englishPath) }],
  ]
  return links
}

function stripFrontmatter(markdown: string): string {
  if (!markdown.startsWith('---')) return markdown
  const end = markdown.indexOf('\n---', 3)
  if (end === -1) return markdown
  return markdown.slice(end + 4)
}

function stripMarkdown(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function deriveDescription(markdown: string, maxLength = 155): string | null {
  const body = stripFrontmatter(markdown)
  const paragraphs: string[] = []
  let started = false
  for (const rawLine of body.split('\n')) {
    const line = rawLine.trim()
    if (!line) {
      if (started) break
      continue
    }
    if (line.startsWith('#')) continue
    if (line.startsWith('<') || line.startsWith('|') || line.startsWith('```')) continue
    if (line.startsWith(':::') || line.startsWith('- ') || line.startsWith('* ') || /^\d+\.\s/.test(line)) {
      if (started) break
      continue
    }
    started = true
    paragraphs.push(line)
  }
  const text = stripMarkdown(paragraphs.join(' '))
  if (text.length < 50) return null
  if (text.length <= maxLength) return text
  const sliced = text.slice(0, maxLength - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`
}

export async function descriptionFromFile(filePath: string | undefined): Promise<string | null> {
  if (!filePath) return null
  const absolutePath = filePath.startsWith('/') ? filePath : `${process.cwd()}/${filePath}`
  try {
    const markdown = await readFile(absolutePath, 'utf8')
    return deriveDescription(markdown)
  } catch {
    return null
  }
}

function pageTitle(pageData: PageData): string {
  const title = String(pageData.frontmatter?.title ?? pageData.title ?? SITE_NAME).trim()
  if (!title || title === SITE_NAME) return SITE_NAME
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
}

function pageDescription(pageData: PageData, fallback: string): string {
  const description = String(pageData.frontmatter?.description ?? pageData.description ?? '').trim()
  return description || fallback
}

function isoDate(value: unknown): string | undefined {
  if (!value) return undefined
  if (typeof value === 'number' && Number.isFinite(value)) {
    return new Date(value).toISOString().slice(0, 10)
  }
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10)
  const text = String(value).slice(0, 10)
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : undefined
}

function breadcrumbJsonLd(relativePath: string, title: string): JsonLd {
  const locale = localeFromRelativePath(relativePath)
  const englishPath = englishRelativePath(relativePath)
  const homePath = locale === 'en' ? 'index.md' : `${locale}/index.md`
  const items: JsonLd[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: SITE_NAME,
      item: absoluteUrl(homePath),
    },
  ]
  if (englishPath !== 'index.md') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: title.replace(` | ${SITE_NAME}`, ''),
      item: absoluteUrl(relativePath),
    })
  }
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

function organizationJsonLd(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${ORG_URL}#organization`,
    name: ORG_NAME,
    url: ORG_URL,
    logo: LOGO_URL,
    sameAs: ['https://github.com/OpenSelfHosting'],
  }
}

function softwareJsonLd(): JsonLd {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_ORIGIN}#software`,
    name: SITE_NAME,
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Android, iOS, macOS, Linux, Windows',
    url: SITE_ORIGIN,
    downloadUrl: `${SITE_ORIGIN}/guide/download`,
    softwareHelp: `${SITE_ORIGIN}/guide/overview`,
    license: 'https://opensource.org/licenses/MIT',
    publisher: { '@id': `${ORG_URL}#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free plan includes a full encrypted vault, export, and encrypted backups.',
    },
  }
}

export function jsonLdForPage(pageData: PageData, fallbackDescription: string): JsonLd {
  const relativePath = pageData.relativePath
  const title = pageTitle(pageData)
  const description = pageDescription(pageData, fallbackDescription)
  const url = absoluteUrl(relativePath)
  const englishPath = englishRelativePath(relativePath)
  const graph: JsonLd[] = [organizationJsonLd(), breadcrumbJsonLd(relativePath, title)]

  if (englishPath === 'index.md') {
    graph.push(
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}#website`,
        name: SITE_NAME,
        url: SITE_ORIGIN,
        description,
        publisher: { '@id': `${ORG_URL}#organization` },
        inLanguage: localeFromRelativePath(relativePath),
      },
      softwareJsonLd(),
    )
  } else if (englishPath.startsWith('blog/') && englishPath !== 'blog/index.md') {
    const cover = pageData.frontmatter?.cover
    graph.push({
      '@type': 'BlogPosting',
      headline: String(pageData.frontmatter?.title ?? pageData.title ?? title),
      description,
      url,
      mainEntityOfPage: url,
      datePublished: isoDate(pageData.frontmatter?.date),
      dateModified: isoDate(pageData.lastUpdated) ?? isoDate(pageData.frontmatter?.date),
      image: cover ? `${SITE_ORIGIN}${String(cover)}` : DEFAULT_OG_IMAGE,
      author: { '@id': `${ORG_URL}#organization` },
      publisher: {
        '@type': 'Organization',
        name: ORG_NAME,
        logo: { '@type': 'ImageObject', url: LOGO_URL },
      },
      inLanguage: localeFromRelativePath(relativePath),
    })
  } else {
    graph.push({
      '@type': 'WebPage',
      name: title,
      description,
      url,
      isPartOf: { '@id': `${SITE_ORIGIN}#website` },
      inLanguage: localeFromRelativePath(relativePath),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function fallbackDescriptionFor(relativePath: string): string {
  return LOCALE_FALLBACK_DESCRIPTIONS[localeFromRelativePath(relativePath)] ?? LOCALE_FALLBACK_DESCRIPTIONS.en
}

export function seoHead(ctx: TransformContext, fallbackDescription?: string): HeadConfig[] {
  const { pageData } = ctx
  const relativePath = pageData.relativePath
  const url = absoluteUrl(relativePath)
  const title = pageTitle(pageData)
  const description = pageDescription(pageData, fallbackDescription ?? fallbackDescriptionFor(relativePath))
  const cover = pageData.frontmatter?.cover
  const image = cover ? `${SITE_ORIGIN}${String(cover)}` : DEFAULT_OG_IMAGE
  const noindex = isNoindexPath(relativePath)
  const head: HeadConfig[] = [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:type', content: cover ? 'article' : 'website' }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: image }],
    ['script', { type: 'application/ld+json' }, JSON.stringify(jsonLdForPage(pageData, fallbackDescription ?? fallbackDescriptionFor(relativePath)))],
  ]

  if (noindex) {
    head.push(['meta', { name: 'robots', content: 'noindex, follow' }])
  } else {
    head.push(...hreflangLinks(relativePath))
  }

  if (cover) {
    const date = isoDate(pageData.frontmatter?.date)
    head.push(
      ['meta', { property: 'og:image:width', content: '1440' }],
      ['meta', { property: 'og:image:height', content: '770' }],
    )
    if (date) head.push(['meta', { property: 'article:published_time', content: date }])
  }

  return head
}

export function sitemapLinksForUrl(url: string): { lang: string; hreflang: string; url: string }[] {
  const path = url.replace(SITE_ORIGIN, '') || '/'
  if (path === '/BRAND_ASSETS') return []
  const localeMatch = path.match(/^\/(ar|bn|es|fr|hi|pt|ru|ur|zh)(\/|$)/)
  const englishPath = localeMatch ? path.replace(`/${localeMatch[1]}`, '') || '/' : path
  const englishUrl = `${SITE_ORIGIN}${englishPath === '/' ? '/' : englishPath}`
  return [
    { lang: 'en', hreflang: 'en', url: englishUrl },
    ...LOCALE_PREFIXES.map((locale) => ({
      lang: locale,
      hreflang: locale,
      url: `${SITE_ORIGIN}/${locale}${englishPath === '/' ? '/' : englishPath}`,
    })),
    { lang: 'x-default', hreflang: 'x-default', url: englishUrl },
  ]
}
