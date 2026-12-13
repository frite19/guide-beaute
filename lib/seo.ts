/** Shared SEO helpers for Éclatia. No design changes — metadata only. */

const SITE_URL = 'https://guide-beaute.pages.dev';

/** Truncate at a word boundary, keeping the ellipsis inside the limit. */
export function clip(value: string, max: number): string {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${body.trimEnd()}…`;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Éclatia',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    email: 'limitlessmind19@gmail.com',
  };
}

export function breadcrumbSchema(items: { name: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

export function articleSchema(entry: {
  headline: string;
  description: string;
  image?: string;
  dateModified?: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.headline,
    description: entry.description,
    ...(entry.image ? { image: entry.image } : {}),
    ...(entry.dateModified ? { dateModified: entry.dateModified } : {}),
    mainEntityOfPage: `${SITE_URL}${entry.url}`,
    publisher: { '@type': 'Organization', name: 'Éclatia' },
  };
}
