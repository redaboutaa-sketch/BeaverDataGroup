export const SITE_URL = 'https://beaverdatagroup.fr';
export const SITE_NAME = 'Beaver Data Group';

export interface Seo { title: string; description: string }

/** Metadata for routes that are not backed by a content item. */
export const STATIC_SEO: Record<string, Seo> = {
  '/': { title: 'Cabinet conseil Data & IA | Beaver Data Group', description: "Cabinet de conseil et d'ingénierie Data & IA : stratégie, plateformes de données, SAP, IA industrielle et transformation. France et Maroc." },
  '/offres': { title: 'Nos offres de conseil Data & IA | Beaver Data Group', description: "Neuf pôles d'expertise : stratégie, data engineering, SAP, BI, IA, industrie 4.0, gouvernance, formation et managed services." },
  '/technologies': { title: 'Notre écosystème technologique Data & IA | BDG', description: 'Microsoft Azure, Databricks, SAP, Microsoft Fabric, Power BI, IA générative et les technologies de nos plateformes de données.' },
  '/secteurs': { title: 'Data & IA par secteur d’activité | Beaver Data Group', description: 'Industrie, métallurgie, banque, retail, transport, énergie, télécoms et services : enjeux, cas d’usage et indicateurs Data & IA.' },
  '/cas-usage': { title: "Cas d'usage Data & IA en entreprise | Beaver Data Group", description: "Bibliothèque d'exemples de cas d'usage Data & IA : SAP, industrie, finance, supply chain et agents IA, filtrables par métier." },
  '/innovation': { title: 'Innovation : agents IA et Knowledge Graphs | BDG', description: "Laboratoire d'innovation : IA agentique, orchestration multi-agents, Knowledge Graphs, ontologies et decision intelligence." },
  '/insights': { title: 'Insights Data & IA : analyses et guides | BDG', description: 'Guides pratiques sur la stratégie Data & IA, SAP, Databricks, Microsoft Fabric, l’industrie 4.0 et l’IA générative.' },
  '/diagnostic-data-ia': { title: 'Diagnostic maturité Data & IA gratuit en 3 minutes', description: '12 questions pour évaluer votre maturité Data & IA : score sur 100, radar par dimension et recommandations prioritaires.' },
  '/contact': { title: 'Contact : parlons de votre projet Data & IA | BDG', description: 'Échangez avec Beaver Data Group sur votre projet Data, IA, SAP ou industrie 4.0.' },
};

export const PAGE_SLUGS = ['a-propos', 'notre-fondateur', 'france-maroc', 'partenaires', 'carrieres', 'mentions-legales', 'politique-confidentialite', 'gestion-cookies'];
export const INNOVATION_SLUGS = ['agents-ia', 'knowledge-graphs', 'decision-intelligence'];

export type ContentRoute = { type: 'offer' | 'technology' | 'sector' | 'usecase' | 'article' | 'innovation' | 'page'; slug: string };

const PREFIXES: [string, ContentRoute['type']][] = [
  ['/offres/', 'offer'], ['/technologies/', 'technology'], ['/secteurs/', 'sector'],
  ['/cas-usage/', 'usecase'], ['/insights/', 'article'], ['/innovation/', 'innovation'],
];

export function contentRouteFor(path: string): ContentRoute | null {
  for (const [prefix, type] of PREFIXES) {
    if (path.startsWith(prefix) && path.length > prefix.length) return { type, slug: path.slice(prefix.length) };
  }
  const slug = path.slice(1);
  return PAGE_SLUGS.includes(slug) ? { type: 'page', slug } : null;
}

export function pathFor(type: string, slug: string): string | null {
  if (type === 'page') return `/${slug}`;
  const found = PREFIXES.find(([, t]) => t === type);
  return found ? `${found[0]}${slug}` : null;
}
