import { prerender } from 'react-dom/static.edge';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import {
  getGetContentQueryKey, getGetDiagnosticQuestionsQueryKey, getGetSiteQueryKey, getListContentQueryKey,
  type ContentItem, type ContentSummary, type SiteInfo,
} from '@workspace/api-client-react';
import { SITE_NAME, SITE_URL, STATIC_SEO, contentRouteFor, pathFor, type Faq } from '@workspace/content';
import App from './App';

export interface RenderResult { status: number; html: string; head: string; state: string }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');

const SECTION_LABELS: Record<string, [string, string]> = {
  offer: ['Offres', '/offres'], technology: ['Technologies', '/technologies'], sector: ['Secteurs', '/secteurs'],
  usecase: ["Cas d'usage", '/cas-usage'], article: ['Insights', '/insights'], innovation: ['Innovation', '/innovation'],
};

function jsonLd(path: string, title: string, description: string, site: SiteInfo, item?: ContentItem) {
  const url = SITE_URL + path;
  const organization = {
    '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME, alternateName: 'BDG', url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`, slogan: 'Data. Intelligence. Impact.', foundingDate: '2024',
    founder: { '@type': 'Person', name: 'Reda Boutaa' }, areaServed: ['FR', 'BE', 'LU', 'CH', 'MA'],
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
    ...(site.linkedinUrl ? { sameAs: [site.linkedinUrl] } : {}),
  };
  const graph: object[] = [organization];
  const crumbs: [string, string][] = [['Accueil', '/']];
  if (item && SECTION_LABELS[item.type]) crumbs.push(SECTION_LABELS[item.type]);
  if (path !== '/') crumbs.push([item?.title ?? title.split('|')[0].trim(), path]);
  if (crumbs.length > 1) {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + p })) });
  }
  if (path === '/notre-fondateur') {
    graph.push({ '@type': 'Person', name: 'Reda Boutaa', jobTitle: 'Fondateur et CEO', worksFor: { '@id': organization['@id'] }, url });
  }
  if (item?.type === 'offer') {
    graph.push({ '@type': 'Service', name: item.title, description, url, provider: { '@id': organization['@id'] }, areaServed: organization.areaServed });
  }
  const data = (item?.data ?? {}) as { faq?: Faq[]; publishedAt?: string; updatedAt?: string; author?: string };
  if (item?.type === 'article') {
    graph.push({
      '@type': 'Article', headline: item.title, description, url, inLanguage: 'fr',
      datePublished: data.publishedAt, dateModified: data.updatedAt ?? data.publishedAt,
      author: data.author && data.author !== SITE_NAME ? { '@type': 'Person', name: data.author } : { '@id': organization['@id'] },
      publisher: { '@id': organization['@id'] },
    });
  }
  if (data.faq?.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: data.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export async function render(path: string, api: <T>(p: string) => Promise<T | null>): Promise<RenderResult> {
  const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } });
  const route = contentRouteFor(path);
  const [site, list, item, questions] = await Promise.all([
    api<SiteInfo>('/api/site'),
    api<ContentSummary[]>('/api/content'),
    route ? api<ContentItem>(`/api/content/${route.type}/${encodeURIComponent(route.slug)}`) : null,
    path === '/diagnostic-data-ia' ? api<unknown>('/api/diagnostic/questions') : null,
  ]);
  if (!site || !list) throw new Error('API unavailable');
  queryClient.setQueryData(getGetSiteQueryKey(), site);
  queryClient.setQueryData(getListContentQueryKey(), list);
  if (route && item) queryClient.setQueryData(getGetContentQueryKey(route.type, route.slug), item);
  if (questions) queryClient.setQueryData(getGetDiagnosticQuestionsQueryKey(), questions);

  const isPrivate = /^\/(admin(\/.*)?|connexion|mot-de-passe-oublie|reinitialisation)$/.test(path);
  const known = isPrivate || Boolean(STATIC_SEO[path]) || Boolean(item && pathFor(item.type, item.slug) === path);
  const seo = item
    ? { title: item.seoTitle || `${item.title} | ${SITE_NAME}`, description: item.seoDescription || item.summary }
    : (STATIC_SEO[path] ?? { title: known ? `Administration | ${SITE_NAME}` : `Page introuvable | ${SITE_NAME}`, description: '' });
  const url = SITE_URL + path;
  const head = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${known && !isPrivate ? 'index, follow' : 'noindex, nofollow'}" />`,
    ...(known && !isPrivate
      ? [
          `<link rel="canonical" href="${esc(url)}" />`,
          `<meta property="og:type" content="${item?.type === 'article' ? 'article' : 'website'}" />`,
          `<meta property="og:site_name" content="${SITE_NAME}" />`,
          `<meta property="og:locale" content="fr_FR" />`,
          `<meta property="og:title" content="${esc(seo.title)}" />`,
          `<meta property="og:description" content="${esc(seo.description)}" />`,
          `<meta property="og:url" content="${esc(url)}" />`,
          `<meta property="og:image" content="${SITE_URL}/opengraph.jpg" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<script type="application/ld+json">${json(jsonLd(path, seo.title, seo.description, site, item ?? undefined))}</script>`,
        ]
      : []),
  ].join('\n    ');

  // The back-office is client-rendered only.
  // prerender (unlike renderToString) waits for lazy routes, so they are fully server-rendered.
  const html = isPrivate ? '' : await new Response((await prerender(<App queryClient={queryClient} ssrPath={path} />)).prelude).text();
  return {
    status: known ? 200 : 404,
    html,
    head,
    state: isPrivate ? '' : `<script type="application/json" id="app-state">${json(dehydrate(queryClient))}</script>`,
  };
}
