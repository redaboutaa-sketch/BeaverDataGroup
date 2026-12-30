import type { ReactNode } from 'react';
import { useParams } from 'wouter';
import { STATIC_SEO, type PageData } from '@workspace/content';
import { useSeo } from '@/lib/seo';
import { pick, useAllItems, useItems } from '../lib/content';
import { Chain, INNOVATION_CHAIN } from '../components/Chain';
import { Demos } from '../components/Demos';
import { ContentGate, EditorialSections } from '../components/content-page';
import { AgentGraph } from '../components/visuals';
import { Cta, CtaBand, FaqBlock, OfferLinks, PageHero, Section, TextLink } from '../components/ui';

const PageGate = ContentGate<PageData>;

const AXES: { n: string; title: string; text: string; slug?: string }[] = [
  { n: '01', title: 'Agentic AI', text: "Des agents dotés d'un rôle, d'outils autorisés et de limites explicites, pour traiter une tâche de bout en bout.", slug: 'agents-ia' },
  { n: '02', title: 'Multi-Agent Orchestration', text: 'Plusieurs spécialistes coordonnés, qui se contrôlent et rendent un résultat unique.' },
  { n: '03', title: 'Enterprise Knowledge Graphs', text: "Les objets de l'entreprise et leurs relations, pour des réponses reliées à des faits.", slug: 'knowledge-graphs' },
  { n: '04', title: 'Semantic & Ontology Engineering', text: 'Un vocabulaire métier formalisé, partagé par les équipes, les applications et les modèles.' },
  { n: '05', title: 'Decision Intelligence', text: 'Données, modèles et règles assemblés autour de la décision à prendre.', slug: 'decision-intelligence' },
  { n: '06', title: 'Responsible AI', text: "Évaluation, traçabilité, supervision humaine et maîtrise des risques dès la conception." },
];

export function InnovationPage() {
  useSeo(STATIC_SEO['/innovation'].title, STATIC_SEO['/innovation'].description, '/innovation');
  const { items } = useItems('innovation');
  return (
    <>
      <PageHero crumbs={[['Innovation']]} title="Le laboratoire où l'IA apprend votre entreprise." lede="Beaver Data Group Innovation conçoit des architectures d'intelligence artificielle intégrées aux données et aux processus de l'entreprise." visual={<AgentGraph />}>
        <Cta href="#simulations">Manipuler les simulations</Cta>
      </PageHero>
      <Section>
        <h2 className="t-h2 max-w-[20ch]">Six axes de recherche appliquée</h2>
        <ol className="mt-12 grid gap-x-14 md:grid-cols-2">
          {AXES.map((a) => (
            <li key={a.n} className="grid grid-cols-[3rem_1fr] border-t-2 border-teal py-8">
              <span className="font-display text-lg font-semibold text-teal-deep">{a.n}.</span>
              <div><h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.025em]">{a.title}</h3><p className="mt-2.5 leading-relaxed text-steel">{a.text}</p>{a.slug && items.some((i) => i.slug === a.slug) && <TextLink href={`/innovation/${a.slug}`} className="mt-3 text-electric">Approfondir</TextLink>}</div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="mist">
        <h2 className="t-h2 max-w-[22ch]">De la donnée à l'action, sous contrôle</h2>
        <p className="t-lede mb-12 mt-5 max-w-[60ch] text-steel">Sept couches. Retirez-en une, et l'agent devient une boîte noire.</p>
        <Chain id="innovation" nodes={INNOVATION_CHAIN} label="Architecture d'un système d'agents" />
      </Section>
      <Section id="simulations" tone="navy">
        <h2 className="t-h2 max-w-[22ch]">Trois agents à mettre à l'épreuve</h2>
        <p className="t-lede mb-10 mt-5 max-w-[62ch] text-frost">Changez les réglages, observez le raisonnement et prenez la décision finale. Tout se passe dans votre navigateur, avec des données fictives.</p>
        <Demos />
      </Section>
      <CtaBand title="Quel agent serait utile chez vous ?" text="Nous identifions avec vous une tâche précise, les données disponibles et le niveau de contrôle nécessaire." label="En parler avec un expert" href="/contact?expertise=intelligence-artificielle" />
    </>
  );
}

const box = (x: number, y: number, w: number, label: string, fill: string, color = '#f4f7fa') => (
  <g key={label}><rect x={x} y={y} width={w} height="46" fill={fill} stroke="#9db6ff" /><text className="font-display" x={x + w / 2} y={y + 29} textAnchor="middle" fill={color} fontSize="17" fontWeight="600">{label}</text></g>
);
const edge = (d: string, label: string, x: number, y: number) => (
  <g key={d}><path d={d} fill="none" stroke="#5f83ae" strokeWidth="1.6" /><text x={x} y={y} textAnchor="middle" fill="#b6c6d8" stroke="#071526" strokeWidth="6" paintOrder="stroke" fontSize="14">{label}</text></g>
);

const VISUALS: Record<string, ReactNode> = {
  'agents-ia': <AgentGraph />,
  'knowledge-graphs': (
    <svg viewBox="0 0 560 430" className="w-full" role="img" aria-label="Exemple de graphe : une bobine est produite sur un laminoir, issue d'une coulée, livrée à une commande et concernée par une non-conformité.">
      {edge('M280 215L110 75', 'produite sur', 190, 140)}{edge('M280 215L450 75', 'issue de', 372, 140)}{edge('M280 215L110 365', 'concernée par', 190, 295)}{edge('M280 215L450 365', 'livrée dans', 372, 295)}{edge('M110 75V365', 'explique', 62, 224)}
      {box(210, 192, 140, 'Bobine', '#245bff')}{box(30, 52, 160, 'Laminoir', '#17334f')}{box(370, 52, 160, 'Coulée', '#17334f')}{box(20, 342, 180, 'Non-conformité', '#00c9b7', '#071526')}{box(370, 342, 160, 'Commande', '#17334f')}
    </svg>
  ),
  'decision-intelligence': (
    <svg viewBox="0 0 560 430" className="w-full" role="img" aria-label="Exemple de décision : un signal ouvre trois options, filtrées par des règles, puis tranchées par un responsable.">
      <g fill="none" stroke="#5f83ae" strokeWidth="1.6"><path d="M280 66V100M280 100H90V140M280 100V140M280 100H470V140M90 186V230H280M280 186V260M470 186V230H280M280 306V350" /></g>
      {box(190, 20, 180, 'Signal', '#17334f')}{box(10, 140, 160, 'Attendre', '#17334f')}{box(200, 140, 160, 'Ajuster', '#245bff')}{box(390, 140, 160, 'Arrêter', '#17334f')}{box(170, 260, 220, 'Règles et contraintes', '#17334f')}{box(170, 350, 220, 'Décision humaine', '#00c9b7', '#071526')}
    </svg>
  ),
};

export function InnovationDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { items } = useAllItems();
  return (
    <PageGate key={slug} type="innovation" slug={slug}>
      {(item) => (
        <>
          <PageHero crumbs={[['Innovation', '/innovation'], [item.title]]} title={item.data.heroTitle || item.title} lede={item.data.heroLede || item.summary} visual={VISUALS[slug]}>
            <Cta href="/contact?expertise=intelligence-artificielle">Étudier un cas concret</Cta>
          </PageHero>
          <EditorialSections sections={item.data.sections} />
          <Section tone="navy-2" tight><div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between"><h2 className="t-h2 max-w-[24ch]">Manipulez trois agents en simulation, sans inscription.</h2><Cta href="/innovation#simulations" variant="light" className="shrink-0">Ouvrir les simulations</Cta></div></Section>
          <FaqBlock items={item.data.faq} />
          <OfferLinks offers={pick(items, 'offer', item.data.relatedOffers)} title="Les offres associées" />
          <CtaBand title="Passer de la démonstration à votre contexte" label={item.data.ctaLabel || 'Échanger avec un expert'} href="/contact?expertise=intelligence-artificielle" />
        </>
      )}
    </PageGate>
  );
}
