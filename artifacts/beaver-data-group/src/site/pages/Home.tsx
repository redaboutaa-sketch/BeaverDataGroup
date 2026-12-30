import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { STATIC_SEO } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { asset, frDate, labelOf, pick, useAllItems, useItems, useSite } from '../lib/content';
import { Chain, INDUSTRY_CHAIN } from '../components/Chain';
import { Ouvrage, StepStructure } from '../components/Ouvrage';
import { AgentGraph, FranceMarocMap, KeyFigures } from '../components/visuals';
import { Cta, CtaBand, Img, Reveal, Section, TextLink, offerNames } from '../components/ui';

const TECH: [string, string][] = [
  ['Microsoft Azure', '/technologies/microsoft-azure'], ['Databricks', '/technologies/databricks'], ['SAP', '/technologies/sap'], ['Microsoft Fabric', '/technologies/microsoft-fabric'],
  ['Power BI', '/technologies/power-bi'], ['AWS', '/technologies'], ['Google Cloud', '/technologies'], ['Snowflake', '/technologies'],
];

const STEPS = [
  { n: '01', title: 'Définir', text: 'Identifier les opportunités, évaluer la maturité, définir les priorités et construire une feuille de route orientée résultats.', offers: ['strategie-data-ia', 'data-governance'] },
  { n: '02', title: 'Construire', text: 'Concevoir les architectures, intégrer les données et développer les plateformes nécessaires aux usages métiers.', offers: ['data-platforms-engineering', 'sap-enterprise-data', 'business-intelligence'] },
  { n: '03', title: 'Industrialiser', text: 'Déployer les solutions analytiques, les modèles IA et les agents intelligents dans les processus opérationnels.', offers: ['intelligence-artificielle', 'industrie-4-0'] },
  { n: '04', title: 'Transformer', text: 'Faire évoluer les organisations, développer les compétences et mesurer durablement la valeur créée.', offers: ['transformation-formation', 'managed-services'] },
];

const INDUSTRY_TOPICS: [string, string][] = [
  ['Convergence OT/IT', "Relier l'atelier et le système d'information sans fragiliser l'un ni l'autre."],
  ['Données temps réel', 'Voir une dérive pendant la production, pas dans le rapport du lendemain.'],
  ['IA industrielle', 'Des modèles conçus avec les métiers et suivis dans la durée.'],
  ['Optimisation de la production', 'Agir sur les arrêts, les cadences et les réglages qui comptent.'],
  ['Maintenance prédictive', "Intervenir au bon moment, sur le bon équipement."],
  ['Qualité produit', "Détecter les défauts plus tôt et en comprendre l'origine."],
  ['Efficacité énergétique', "Rattacher chaque consommation à l'équipement et au lot qui la provoquent."],
  ['Traçabilité', 'Remonter du produit livré jusqu’à la matière et aux paramètres.'],
];

const INNOVATION_TOPICS = ['Agents IA spécialisés', 'Architectures multi-agents', 'Recherche augmentée', 'Knowledge Graphs', 'Ontologies métiers', 'Moteurs de règles', 'Supervision humaine', 'Traçabilité des décisions'];

function Hero() {
  return (
    <section className="on-navy relative overflow-hidden bg-navy text-mist">
      <div aria-hidden className="plan absolute inset-0" />
      <div className="shell relative grid gap-4 pb-6 pt-12 md:pt-16 lg:min-h-[min(50rem,calc(100dvh-4.5rem))] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-12">
        <div className="relative z-10">
          <p className="text-[0.8rem] font-semibold tracking-[0.09em] text-electric-soft sm:text-sm">BEAVER DATA GROUP — CONSEIL & INGÉNIERIE</p>
          <h1 className="t-hero mt-6" data-testid="text-page-title">De la stratégie Data&nbsp;&&nbsp;IA à la performance opérationnelle.</h1>
          <p className="t-lede mt-7 max-w-[56ch] text-frost">Nous accompagnons les entreprises dans la modernisation de leurs plateformes de données, l'industrialisation de l'intelligence artificielle et la transformation de leurs métiers.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Cta href="/contact" testId="link-hero-contact">Parlons de votre projet</Cta>
            <Cta href="/offres" variant="outline-light" testId="link-hero-offers">Découvrir nos expertises</Cta>
          </div>
        </div>
        <Ouvrage className="mx-auto w-full max-w-[24rem] sm:max-w-[32rem] lg:max-w-none lg:scale-[1.12]" />
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <section className="border-b border-line bg-background" aria-labelledby="eco">
      <div className="shell flex flex-col gap-6 py-9 xl:flex-row xl:items-center xl:gap-12">
        <h2 id="eco" className="shrink-0 text-[0.95rem] font-medium tracking-normal text-steel xl:max-w-[9rem]">Notre écosystème technologique</h2>
        <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4 xl:flex xl:justify-between">
          {TECH.map(([name, href]) => <li key={name}><Link href={href} className="inline-block py-2 font-display text-lg font-bold tracking-[-0.03em] text-ink/75 transition-colors hover:text-electric xl:text-xl" data-testid={`link-tech-${name.replace(/\W+/g, '-').toLowerCase()}`}>{name}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}

function Approach() {
  const [step, setStep] = useState(4);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const { items: offers } = useItems('offer');
  useEffect(() => {
    setStep(1);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <Section className="xl:pb-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="t-h2 max-w-[17ch]">Une structure se construit dans l'ordre.</h2>
          <p className="t-lede mt-5 max-w-[46ch] text-steel">Quatre étapes, un seul interlocuteur : ce que nous recommandons au comité de direction, nous savons le construire et le maintenir.</p>
          <StepStructure step={step} className="mt-6 w-full max-w-[34rem]" />
        </div>
        <ol className="lg:pt-6">
          {STEPS.map((s, i) => {
            const on = step === i + 1;
            return (
              <li key={s.n} data-step={i + 1} ref={(el) => { refs.current[i] = el; }} className="border-t-2 border-line py-9 lg:py-14" onMouseEnter={() => setStep(i + 1)} onFocus={() => setStep(i + 1)}>
                <div className="flex items-baseline gap-5">
                  <span className={cn('font-display text-lg font-semibold transition-colors', on ? 'text-electric' : 'text-steel')}>{s.n}.</span>
                  <div>
                    <h3 className={cn('font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-semibold leading-none tracking-[-0.035em] transition-colors duration-300', on ? 'text-electric' : 'text-ink')}>{s.title}</h3>
                    <p className="mt-4 max-w-[48ch] text-[1.05rem] leading-relaxed text-steel">{s.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
                      {offerNames(offers, s.offers).map((o) => <li key={o.slug}><TextLink href={`/offres/${o.slug}`} className="text-[0.97rem]">{o.label}</TextLink></li>)}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

function Expertises() {
  const { items } = useItems('offer');
  const [on, setOn] = useState(0);
  if (!items.length) return null;
  const current = items[Math.min(on, items.length - 1)];
  return (
    <Section tone="mist">
      <h2 className="t-h2 max-w-[22ch]">Neuf expertises, une même exigence d'exécution.</h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <ul className="border-t border-ink/15">
          {items.map((o, i) => (
            <li key={o.slug} className="border-b border-ink/15">
              <Link href={`/offres/${o.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="group grid grid-cols-[1fr_5.5rem] items-center gap-5 py-5 sm:grid-cols-[1fr_8rem] lg:grid-cols-[2.5rem_1fr_1.5rem] lg:py-[1.15rem]" data-testid={`link-expertise-${o.slug}`}>
                <span className={cn('hidden font-display text-sm font-semibold lg:block', on === i ? 'text-electric' : 'text-steel')}>{o.meta.number}</span>
                <span className={cn('font-display text-xl font-semibold leading-tight tracking-[-0.022em] transition-[color,transform] duration-300 md:text-[1.7rem]', on === i ? 'lg:translate-x-2 lg:text-electric' : '')}>{labelOf(o)}</span>
                <Img src={o.meta.image} className="aspect-[4/3] lg:hidden" />
                <ArrowUpRight aria-hidden className={cn('hidden size-5 text-electric transition-opacity lg:block', on === i ? 'opacity-100' : 'opacity-0')} />
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <div className="sticky top-28" key={current.slug}>
            <Img src={current.meta.image} className="fade-swap aspect-[4/5] max-h-[34rem] w-full" />
            <p className="fade-swap mt-5 leading-relaxed text-steel">{current.summary}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Industry() {
  return (
    <section className="bg-background">
      <div className="on-navy relative isolate flex min-h-[34rem] items-end overflow-hidden bg-navy text-mist md:min-h-[44rem]">
        <img src={asset('/images/site/industrie-panorama.webp')} alt="Nef d'une usine métallurgique avec des bobines d'acier et un pont roulant" width={1200} height={900} loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[50%_60%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/60 to-navy/10" />
        <div className="shell pb-14 pt-40 md:pb-20">
          <h2 className="t-h1 max-w-[20ch]">L'intelligence artificielle au cœur de vos opérations industrielles.</h2>
          <p className="t-lede mt-6 max-w-[58ch] text-[#d5e0ec]">Du capteur au comité de direction, nous relions l'atelier, le système d'information et la décision.</p>
        </div>
      </div>
      <div className="shell py-20 md:py-28">
        <Chain id="industrie" nodes={INDUSTRY_CHAIN} label="Chaîne de la donnée industrielle" />
        <dl className="mt-20 grid gap-x-10 border-t border-line sm:grid-cols-2 xl:grid-cols-4">
          {INDUSTRY_TOPICS.map(([t, d]) => <div key={t} className="border-b border-line py-6"><dt className="font-display text-lg font-semibold tracking-tight">{t}</dt><dd className="mt-1.5 text-[0.97rem] leading-relaxed text-steel">{d}</dd></div>)}
        </dl>
        <div className="mt-12 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[72ch] leading-relaxed text-steel"><strong className="font-semibold text-ink">Une aide à la décision, jamais un contournement.</strong> Nos solutions IA assistent les équipes dans le respect des contraintes de sécurité industrielle. Elles restent séparées des systèmes de contrôle critiques.</p>
          <Cta href="/offres/industrie-4-0" className="shrink-0">Notre expertise Industrie 4.0</Cta>
        </div>
      </div>
    </section>
  );
}

function InnovationBlock() {
  return (
    <Section tone="navy" className="relative overflow-hidden">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <p className="font-semibold text-teal">Beaver Data Group Innovation</p>
          <h2 className="t-h1 mt-4 max-w-[17ch]">Des agents IA connectés à la réalité de votre entreprise.</h2>
          <ul className="mt-10 grid gap-x-10 border-t border-navy-3 sm:grid-cols-2">
            {INNOVATION_TOPICS.map((t) => <li key={t} className="border-b border-navy-3 py-3.5 font-medium">{t}</li>)}
          </ul>
          <Cta href="/innovation" className="mt-10" testId="link-home-innovation">Explorer notre laboratoire d'innovation</Cta>
        </div>
        <AgentGraph />
      </div>
    </Section>
  );
}

function Founder() {
  const site = useSite();
  if (!site?.keyFigures?.length) return null;
  return (
    <Section>
      <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 className="t-h2 max-w-[18ch]">L'expérience de notre fondateur en chiffres</h2>
        <div>
          <p className="leading-relaxed text-steel">Ces indicateurs proviennent du parcours professionnel de Reda Boutaa, avant et en dehors de Beaver Data Group. Ils ne décrivent ni les effectifs ni les réalisations commerciales du cabinet.</p>
          <TextLink href="/notre-fondateur" className="mt-3 text-electric">Découvrir son parcours</TextLink>
        </div>
      </div>
      <KeyFigures figures={site.keyFigures} />
    </Section>
  );
}

function UseCases() {
  const { items } = useItems('usecase');
  const chosen = [0, 4, 6, 7, 11, 14].flatMap((i) => items[i] ?? []);
  const list = chosen.length === 6 ? chosen : items.slice(0, 6);
  if (!list.length) return null;
  return (
    <Section tone="mist">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="t-h2 max-w-[20ch]">Six problèmes concrets, et la façon de les traiter.</h2>
        <TextLink href="/cas-usage" className="text-electric">Parcourir la bibliothèque</TextLink>
      </div>
      <p className="mt-4 max-w-[64ch] text-steel">Exemples de cas d'usage illustratifs, sans référence à un client.</p>
      <ul className="mt-12">
        {list.map((u) => (
          <li key={u.slug} className="border-t border-ink/15 last:border-b">
            <Link href={`/cas-usage/${u.slug}`} className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[11rem_1fr] lg:grid-cols-[12rem_1.1fr_1fr_1.5rem]" data-testid={`link-home-usecase-${u.slug}`}>
              <span className="text-sm font-medium leading-relaxed text-teal-deep lg:pt-1">{u.meta.solutionType}</span>
              <span className="t-h3 transition-colors group-hover:text-electric">{u.title}</span>
              <span className="line-clamp-3 leading-relaxed text-steel md:col-start-2 lg:col-start-3">{u.summary}</span>
              <ArrowUpRight aria-hidden className="mt-1 hidden size-5 text-electric transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:block" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function FranceMaroc() {
  return (
    <Section tone="navy-2">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
        <FranceMarocMap className="order-2 lg:order-1" />
        <div className="order-1 lg:order-2">
          <h2 className="t-h2 max-w-[17ch]">Une expertise internationale, une proximité opérationnelle.</h2>
          <p className="t-lede mt-6 max-w-[52ch] text-frost">Une seule équipe projet, des deux côtés de la Méditerranée. Mêmes méthodes, mêmes outils, même responsable devant vous.</p>
          <ol className="mt-10 border-t border-navy-3">
            {[['Conseil stratégique', 'Cadrage avec la direction, arbitrages et priorités.'], ['Architecture senior', 'Des choix techniques portés par des profils expérimentés.'], ['Ingénierie', "Développement, tests et industrialisation en continu."], ['Accompagnement opérationnel', 'Support, évolution et transfert de compétences.']].map(([t, d]) => (
              <li key={t} className="grid gap-1 border-b border-navy-3 py-4 sm:grid-cols-[1fr_1.3fr] sm:gap-6"><span className="font-display text-lg font-semibold">{t}</span><span className="leading-relaxed text-frost">{d}</span></li>
            ))}
          </ol>
          <Cta href="/france-maroc" variant="outline-light" className="mt-9">Comprendre le modèle</Cta>
        </div>
      </div>
    </Section>
  );
}

function Insights() {
  const { items } = useItems('article');
  const [first, ...rest] = items.slice(0, 3);
  if (!first) return null;
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="t-h2">Pour décider en connaissance de cause</h2>
        <TextLink href="/insights" className="text-electric">Tous les articles</TextLink>
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-0">
        <Link href={`/insights/${first.slug}`} className="group block bg-navy p-7 text-mist transition-colors hover:bg-electric md:p-12" data-testid={`link-home-article-${first.slug}`}>
          <span className="text-sm text-frost group-hover:text-mist">{[first.meta.category, frDate(first.meta.publishedAt)].filter(Boolean).join(', ')}</span>
          <h3 className="mt-16 font-display text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-[1.12] tracking-[-0.03em] md:mt-28">{first.title}</h3>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-frost group-hover:text-mist">{first.summary}</p>
        </Link>
        <ul className="flex flex-col lg:pl-14">
          {rest.map((a) => (
            <li key={a.slug} className="flex-1 border-t border-line pb-9 pt-6 last:border-b">
              <Link href={`/insights/${a.slug}`} className="group block" data-testid={`link-home-article-${a.slug}`}>
                <span className="text-sm text-steel">{[a.meta.category, frDate(a.meta.publishedAt)].filter(Boolean).join(', ')}</span>
                <h3 className="t-h3 mt-2 group-hover:text-electric">{a.title}</h3>
                <p className="mt-2 line-clamp-3 leading-relaxed text-steel">{a.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function Home() {
  useSeo(STATIC_SEO['/'].title, STATIC_SEO['/'].description, '/');
  const { items } = useAllItems();
  const industry = pick(items, 'sector', ['industrie', 'metallurgie', 'energie']);
  return (
    <>
      <Hero />
      <Ecosystem />
      <Approach />
      <Expertises />
      <Industry />
      {industry.length > 0 && (
        <nav aria-label="Secteurs industriels" className="border-t border-line bg-background"><ul className="shell flex flex-wrap gap-x-10 gap-y-1 py-7">{industry.map((s) => <li key={s.slug}><TextLink href={`/secteurs/${s.slug}`}>{labelOf(s)}</TextLink></li>)}<li><TextLink href="/secteurs">Tous les secteurs</TextLink></li></ul></nav>
      )}
      <InnovationBlock />
      <Reveal><Founder /></Reveal>
      <UseCases />
      <FranceMaroc />
      <Insights />
      <CtaBand title="Quel est votre prochain défi Data & IA ?" text="Décrivez votre contexte en quelques lignes, ou commencez par situer votre organisation en trois minutes." label="Échanger avec un expert" secondary={<Cta href="/diagnostic-data-ia" variant="outline-light" className="border-[#fdfeff]/70" testId="link-home-diagnostic">Évaluer ma maturité Data & IA</Cta>} />
    </>
  );
}
