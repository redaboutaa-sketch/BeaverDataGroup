export const CONTENT_TYPES = ['offer', 'technology', 'sector', 'usecase', 'article', 'innovation', 'page', 'partner'] as const;
export type ContentType = (typeof CONTENT_TYPES)[number];
export type ContentStatus = 'draft' | 'published';

export interface TitledText { title: string; text: string }
export interface Faq { q: string; a: string }
export interface Source { label: string; url: string }
export interface ExtraSection { title: string; intro?: string; paragraphs?: string[]; items?: TitledText[]; bullets?: string[] }

export interface OfferData {
  number: string; // "01".."09"
  shortTitle: string; // menu label
  image?: string; // public path, e.g. "/images/offers/x.webp"
  heroTitle: string;
  heroLede: string;
  stakes: string[];
  challenges: TitledText[];
  services: { title: string; items: string[] }[];
  methodology: TitledText[];
  deliverables: string[];
  technologies: string[];
  examples: (TitledText & { useCaseSlug?: string })[]; // exactly 3
  benefits: TitledText[];
  faq: Faq[]; // 5-8
  relatedOffers: string[]; // offer slugs
  extraSections?: ExtraSection[];
  ctaLabel: string;
}

export interface TechnologyData {
  vendor: string;
  image?: string;
  heroTitle: string;
  heroLede: string;
  overview: string[];
  capabilities: TitledText[];
  components: string[];
  whenToUse: string[];
  approach: TitledText[];
  relatedOffers: string[];
  relatedUseCases: string[];
  faq: Faq[];
  sources: Source[];
}

export interface SectorData {
  image?: string;
  heroTitle: string;
  heroLede: string;
  editorial: { title: string; paragraphs: string[] }[];
  stakes: TitledText[];
  challenges: string[];
  useCaseHighlights: TitledText[];
  useCases: string[]; // use case slugs
  technologies: string[];
  kpis: { name: string; description: string }[];
  relatedOffers: string[];
  ctaLabel: string;
}

export interface UseCaseData {
  sectors: string[]; // human labels, see USE_CASE_SECTORS
  functions: string[]; // see USE_CASE_FUNCTIONS
  technologies: string[];
  solutionType: string; // see SOLUTION_TYPES
  context: string;
  problem: string;
  solution: string;
  architecture: { layer: string; detail: string }[];
  dataNeeded: string[];
  steps: TitledText[];
  benefits: string[];
  kpis: string[];
  relatedOffers: string[];
}

export interface ArticleData {
  author: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string;
  category: string;
  readingMinutes: number;
  keyAnswer: string; // direct answer to the title question, 2-4 sentences
  sections: { heading: string; paragraphs: string[]; bullets?: string[]; subsections?: { heading: string; paragraphs: string[] }[] }[];
  comparison?: { caption: string; columns: string[]; rows: string[][] };
  faq: Faq[];
  sources: Source[];
  relatedOffers: string[];
  relatedArticles: string[];
}

/** Editorial pages (type "page") and innovation pages (type "innovation"). */
export interface PageData {
  eyebrow?: string;
  image?: string;
  heroTitle: string;
  heroLede: string;
  sections: ExtraSection[];
  faq?: Faq[];
  relatedOffers?: string[];
  ctaLabel?: string;
}

export interface PartnerData {
  group: 'Microsoft' | 'Databricks' | 'SAP' | 'Autres technologies';
  solutions: string[];
  relationship: 'maitrisee' | 'partenaire-confirme' | 'partenaire-certifie';
  documentation?: string;
}

export interface SeedItem<D = unknown> {
  type: ContentType;
  slug: string;
  title: string;
  summary: string;
  data: D;
  seoTitle: string; // <= 60 chars
  seoDescription: string; // <= 155 chars
}

export const USE_CASE_SECTORS = ['Industrie', 'Métallurgie', 'Banque et assurance', 'Retail et e-commerce', 'Transport et logistique', 'Énergie', 'Télécommunications', 'Services'];
export const USE_CASE_FUNCTIONS = ['Direction Data & IT', 'Finance', 'Achats', 'Production', 'Maintenance', 'Qualité', 'Supply Chain', 'Commercial et marketing'];
export const SOLUTION_TYPES = ['Modernisation de plateforme', 'Gouvernance', 'IA prédictive', 'IA générative', 'IA agentique', 'Temps réel et IoT', 'Automatisation'];

export interface SiteSettings {
  contactEmail: string;
  phone: string;
  address: string;
  linkedinUrl: string;
  bookingUrl: string;
  founderPhotoUrl: string;
  keyFigures: { value: number; prefix: string; suffix: string; label: string }[];
  legal: {
    companyName: string; legalForm: string; capital: string; siren: string; siret: string; vatNumber: string;
    headOffice: string; publicationDirector: string; publicationContact: string; hostingProvider: string; hostingAddress: string;
  };
  retentionMonths: number;
}
