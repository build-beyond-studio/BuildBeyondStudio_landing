import { Metadata } from 'next';

export const SITE_TITLE_SUFFIX = ' | Build Beyond Studio';

/**
 * Helper to build metadata with self-referencing canonical URL.
 * Plain string titles use the root layout template ("%s | Build Beyond Studio").
 * Pass `{ absolute: '...' }` in `metadata.title` to bypass the template.
 * @param path The path of the route (e.g. '/' or '/services/white-label')
 * @param title Optional title
 * @param description Optional description
 * @param extra Optional extra Metadata fields
 */
export function buildMetadata(path: string, metadata: Partial<Metadata>): Metadata;
export function buildMetadata(
  path: string,
  title?: string,
  description?: string,
  extra?: Partial<Metadata>
): Metadata;
export function buildMetadata(
  path: string,
  titleOrMetadata?: string | Partial<Metadata>,
  description?: string,
  metadataExtra: Partial<Metadata> = {}
): Metadata {
  const baseUrl = 'https://buildbeyondstudio.com';
  const pathname = new URL(path, baseUrl).pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = pathname === '/' ? baseUrl : `${baseUrl}${pathname}`;
  const extra = typeof titleOrMetadata === 'object' ? titleOrMetadata : metadataExtra;
  const rawTitle = typeof titleOrMetadata === 'string' ? titleOrMetadata : extra.title;
  const isAbsoluteTitle =
    typeof rawTitle === 'object' &&
    rawTitle !== null &&
    'absolute' in rawTitle &&
    typeof rawTitle.absolute === 'string';
  const resolvedTitle = isAbsoluteTitle
    ? rawTitle.absolute.trim()
    : typeof rawTitle === 'string'
      ? rawTitle.trim()
      : undefined;
  const pageDescription = description ?? extra.description ?? undefined;
  const fullTitle = isAbsoluteTitle
    ? resolvedTitle
    : resolvedTitle
      ? `${resolvedTitle}${SITE_TITLE_SUFFIX}`
      : 'Build Beyond Studio';
  const defaultImage = {
    url: 'https://buildbeyondstudio.com/og-home.png',
    width: 1200,
    height: 630,
    alt: 'Build Beyond Studio',
  };
  const openGraphType =
    extra.openGraph && 'type' in extra.openGraph ? extra.openGraph.type : 'website';
  const twitterCard =
    extra.twitter && 'card' in extra.twitter ? extra.twitter.card : 'summary_large_image';

  const mergedOpenGraph = {
    ...extra.openGraph,
    title: fullTitle,
    description: pageDescription ?? extra.openGraph?.description,
    url: canonicalUrl,
    type: openGraphType,
    siteName: extra.openGraph?.siteName ?? 'Build Beyond Studio',
    images: extra.openGraph?.images ?? [defaultImage],
  };

  const mergedTwitter = {
    ...extra.twitter,
    card: twitterCard,
    title: fullTitle,
    description: pageDescription ?? extra.twitter?.description,
    images: extra.twitter?.images ?? [defaultImage.url],
  };

  const { keywords: _removedKeywords, ...restExtra } = extra;
  void _removedKeywords;

  return {
    ...restExtra,
    ...(isAbsoluteTitle
      ? { title: { absolute: resolvedTitle! } }
      : resolvedTitle
        ? { title: resolvedTitle }
        : {}),
    ...(pageDescription ? { description: pageDescription } : {}),
    alternates: {
      ...extra.alternates,
      canonical: canonicalUrl,
    },
    openGraph: mergedOpenGraph,
    twitter: mergedTwitter,
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const baseUrl = 'https://buildbeyondstudio.com';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') || item.path.startsWith('#')
        ? (item.path.startsWith('#') ? `${baseUrl}/${item.path}` : item.path)
        : `${baseUrl}${item.path.startsWith('/') ? item.path : '/' + item.path}`,
    })),
  };
}
