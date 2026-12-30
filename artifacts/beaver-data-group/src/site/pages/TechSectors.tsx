import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'wouter';
import { STATIC_SEO, type SectorData, type TechnologyData } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { labelOf, pick, useAllItems, useItems, type Item } from '../lib/content';
import { Chain, INDUSTRY_CHAIN } from '../components/Chain';
import { ContentGate } from '../components/content-page';
import { Cta, CtaBand, FaqBlock, Img, OfferLinks, PageHero, Section, TechList, TextLink, useTechHref, UseCaseLinks, contactFor } from '../components/ui';
import { PhotoHero } from './Offers';

const SectorGate = ContentGate<SectorData>;
const TechnologyGate = ContentGate<TechnologyData>;

const STATUS: Record<string, string> = { 'partenaire-confirme': 'Partenaire technologique', 'partenaire-certifie': 'Partenaire certifié' };
const GROUPS = ['Microsoft', 'Databricks', 'SAP', 'Autres technologies'];

/** Partner status is only shown once it has been documented in the back-office. */
export function EcosystemList({ partners }: { partners: Item[] }) {
  return (
    <div className="border-t border-ink/15">
      {GROUPS.map((g) => {
        const list = partners.filter((p) => p.meta.group === g);
        if (!list.length) return null;
        return (
          <div key={g} className="grid gap-6 border-b border-ink/15 py-10 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{g}</h3>
            <ul className={cn('grid gap-x-10', list.length > 1 && 'sm:grid-cols-2 xl:grid-cols-3', list.length === 1 && 'gap-y-0')}>
              {list.map((p) => {
                const status = STATUS[p.meta.relationship ?? ''];
                const solutions = p.meta.solutions ?? [];
                return (
                  <li key={p.slug} className="py-2.5" data-testid={`row-partner-${p.slug}`}>
                    {list.length > 1 && <p className="font-semibold">{p.title}</p>}
                    {status && <p className="mt-1 inline-block bg-electric px-2 py-0.5 text-sm font-semibold text-[#fdfeff]">{status}</p>}
                    {solutions.length > 0 && (list.length === 1
                      ? <ul className="grid gap-x-10 gap-y-2.5 text-[1.05rem] sm:grid-cols-2 xl:grid-cols-3">{solutions.map((s) => <li key={s} className="tick">{s}</li>)}</ul>
                      : <p className="mt-0.5 text-sm leading-relaxed text-steel">{solutions.filter((s) => s !== p.title).join(', ')}</p>)}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function TechnologiesPage() {
  useSeo(STATIC_SEO['/technologies'].title, STATIC_SEO['/technologies'].description, '/technologies');
  const { items } = useItems('technology');
  const { items: partners } = useItems('partner');
  return (
    <>
      <PageHero crumbs={[['Technologies']]} title="Des plateformes choisies pour vos contraintes." lede="Nous concevons des architectures autour de votre existant, de vos compétences et de vos coûts. L'outil vient après.">
        <Cta href="/contact">Discuter d'un choix technologique</Cta>
      </PageHero>
      <Section>
        <h2 className="t-h2 max-w-[20ch]">Nos technologies prioritaires</h2>
        <ul className="mt-12 grid border-l border-t border-line md:grid-cols-2">
          {items.map((t) => (
            <li key={t.slug} className="border-b border-r border-line">
              <Link href={`/technologies/${t.slug}`} className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-navy md:p-10" data-testid={`link-technology-${t.slug}`}>
                <span className="flex items-start justify-between gap-6">
                  <span className="font-display text-[clamp(1.8rem,3.2vw,3rem)] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-mist">{labelOf(t)}</span>
                  <ArrowUpRight aria-hidden className="size-6 shrink-0 text-electric transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric-soft" />
                </span>
                <span className="mt-10 max-w-[52ch] leading-relaxed text-steel transition-colors group-hover:text-frost">{t.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      {partners.length > 0 && (
        <Section tone="mist">
          <h2 className="t-h2">Notre écosystème technologique</h2>
          <p className="mb-12 mt-5 max-w-[66ch] leading-relaxed text-steel">Technologies que nos équipes mettent en œuvre. Les marques citées appartiennent à leurs propriétaires et n'impliquent pas de partenariat officiel, sauf mention explicite.</p>
          <EcosystemList partners={partners} />
        </Section>
      )}
      <CtaBand title="Un arbitrage de plateforme à préparer ?" text="Nous comparons les options sur vos cas d'usage, vos volumes et votre contrat existant." label="Échanger avec un architecte" />
    </>
  );
}

export function TechnologyPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { items } = useAllItems();
  const hrefOf = useTechHref();
  return (
    <TechnologyGate key={slug} type="technology" slug={slug}>
      {(item) => {
        const d = item.data;
        const offers = pick(items, 'offer', d.relatedOffers);
        const cta = contactFor(offers[0]?.slug);
        return (
          <>
            <PageHero crumbs={[['Technologies', '/technologies'], [item.title]]} title={d.heroTitle || item.title} lede={d.heroLede || item.summary}
              visual={d.components?.length ? (
                <ul aria-label="Composants" className="relative flex flex-col lg:pl-10">
                  {d.components.slice(0, 9).map((c, i) => <li key={c} className={cn('border border-navy-3 px-5 py-2.5 font-display font-semibold tracking-tight -mt-px', i === 0 ? 'bg-electric text-[#fdfeff]' : 'bg-navy-2/80 text-frost')} style={{ marginLeft: `${(i % 4) * 5}%`, marginRight: `${(3 - (i % 4)) * 5}%` }}>{hrefOf(c) && c !== item.title ? <Link href={hrefOf(c)!} className="underline decoration-1 underline-offset-4 hover:text-mist">{c}</Link> : c}</li>)}
                </ul>
              ) : undefined}>
              <Cta href={cta}>Parler de {item.title}</Cta>
            </PageHero>
            {!!d.overview?.length && <Section><div className="grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-20"><h2 className="t-h2">L'essentiel</h2><div className="space-y-5 text-[1.1rem] leading-[1.75] text-steel">{d.overview.map((p) => <p key={p}>{p}</p>)}</div></div></Section>}
            {!!d.capabilities?.length && <Section tone="mist"><h2 className="t-h2">Ce que nous mettons en œuvre</h2><dl className="mt-10 grid gap-x-14 md:grid-cols-2">{d.capabilities.map((c) => <div key={c.title} className="border-t border-ink/15 py-7"><dt className="t-h3">{c.title}</dt><dd className="mt-2 leading-relaxed text-steel">{c.text}</dd></div>)}</dl></Section>}
            {!!d.whenToUse?.length && <Section><div className="grid gap-8 lg:grid-cols-2 lg:gap-20"><h2 className="t-h2 max-w-[16ch]">Dans quels cas la retenir</h2><ul className="space-y-4">{d.whenToUse.map((w) => <li key={w} className="tick text-lg leading-relaxed">{w}</li>)}</ul></div></Section>}
            {!!d.approach?.length && <Section tone="navy"><h2 className="t-h2">Notre approche</h2><ol className="mt-10">{d.approach.map((a, i) => <li key={a.title} className="grid gap-2 border-t border-navy-3 py-7 md:grid-cols-[3rem_1fr_1.6fr] md:gap-8"><span className="font-display text-xl font-semibold text-electric-soft">{i + 1}</span><h3 className="t-h3">{a.title}</h3><p className="leading-relaxed text-frost">{a.text}</p></li>)}</ol></Section>}
            <UseCaseLinks items={pick(items, 'usecase', d.relatedUseCases)} title="Exemples d'utilisation" />
            <OfferLinks offers={offers} title="Les offres qui la mobilisent" />
            <FaqBlock items={d.faq} />
            {!!d.sources?.length && <Section tight className="pt-0 md:pt-0"><h2 className="t-h3">Documentation de référence</h2><ul className="mt-4 space-y-1">{d.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line inline-block py-1 text-electric-deep">{s.label}</a></li>)}</ul></Section>}
            <CtaBand title={`Un projet autour de ${item.title} ?`} text="Nous partons de votre existant et de vos contraintes, puis nous confirmons ensemble si c'est le bon choix." label="Échanger avec un expert" href={cta} />
          </>
        );
      }}
    </TechnologyGate>
  );
}

export function SectorsPage() {
  useSeo(STATIC_SEO['/secteurs'].title, STATIC_SEO['/secteurs'].description, '/secteurs');
  const { items } = useItems('sector');
  return (
    <>
      <PageHero crumbs={[['Secteurs']]} title="Chaque métier a sa propre donnée." lede="Une bobine d'acier, un contrat d'assurance et un colis ne se pilotent pas avec les mêmes indicateurs. Nous partons de vos opérations." />
      <Section tight>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-6">
          {items.map((s, i) => (
            <li key={s.slug} className={i < 2 ? 'md:col-span-3' : 'md:col-span-3 lg:col-span-2'}>
              <Link href={`/secteurs/${s.slug}`} className="group block" data-testid={`link-sector-${s.slug}`}>
                <Img src={s.meta.image} eager={i < 2} className={cn(i < 2 ? 'aspect-[4/3] md:aspect-[5/6] lg:aspect-[4/3.4]' : 'aspect-[3/2]', '[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.03]')} />
                <h2 className={cn('mt-5 font-display font-semibold tracking-[-0.03em] group-hover:text-electric', i < 2 ? 'text-3xl md:text-4xl' : 'text-2xl')}>{s.title}</h2>
                <p className="mt-2 max-w-[56ch] leading-relaxed text-steel">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Votre secteur n'est pas dans la liste ?" text="Les questions de fond se ressemblent. Décrivez-nous votre activité." />
    </>
  );
}

export function SectorPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { items } = useAllItems();
  const industrial = slug === 'industrie' || slug === 'metallurgie';
  return (
    <SectorGate key={slug} type="sector" slug={slug}>
      {(item) => {
        const d = item.data;
        const offers = pick(items, 'offer', d.relatedOffers);
        const href = contactFor(offers[0]?.slug);
        const cta = d.ctaLabel || 'Parlons de votre projet';
        return (
          <>
            <PhotoHero crumbs={[['Secteurs', '/secteurs'], [item.title]]} title={d.heroTitle || item.title} lede={d.heroLede || item.summary} image={d.image} cta={cta} href={href} />
            {!!d.editorial?.length && (
              <Section>
                <div className="space-y-20">{d.editorial.map((e) => <div key={e.title} className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><h2 className="t-h2">{e.title}</h2><div className="space-y-5 text-[1.1rem] leading-[1.78] text-steel">{e.paragraphs.map((p) => <p key={p}>{p}</p>)}</div></div>)}</div>
              </Section>
            )}
            {!!d.stakes?.length && <Section tone="mist"><h2 className="t-h2">Les enjeux du secteur</h2><dl className="mt-10 grid gap-x-14 md:grid-cols-2">{d.stakes.map((s) => <div key={s.title} className="border-t-2 border-ink/80 pb-9 pt-5"><dt className="t-h3">{s.title}</dt><dd className="mt-2 leading-relaxed text-steel">{s.text}</dd></div>)}</dl></Section>}
            {!!d.challenges?.length && <Section><div className="grid gap-8 lg:grid-cols-2 lg:gap-20"><h2 className="t-h2 max-w-[17ch]">Les difficultés Data & IA à lever</h2><ul className="space-y-4">{d.challenges.map((c) => <li key={c} className="tick text-lg leading-relaxed">{c}</li>)}</ul></div></Section>}
            {industrial && <Section tone="navy"><h2 className="t-h2 max-w-[22ch]">De la machine à la décision</h2><p className="t-lede mb-12 mt-5 max-w-[60ch] text-frost">Sélectionnez une couche pour voir son rôle et nos points d'attention.</p><Chain id="secteur" dark nodes={INDUSTRY_CHAIN} label="Chaîne de la donnée industrielle" /></Section>}
            {!!d.useCaseHighlights?.length && <Section tone={industrial ? 'white' : 'navy'}><h2 className="t-h2">Où la donnée fait la différence</h2><ul className="mt-10">{d.useCaseHighlights.map((u) => <li key={u.title} className={cn('grid gap-2 border-t py-7 md:grid-cols-[1fr_1.5fr] md:gap-14', industrial ? 'border-line' : 'border-navy-3')}><h3 className="t-h3">{u.title}</h3><p className={cn('leading-relaxed', industrial ? 'text-steel' : 'text-frost')}>{u.text}</p></li>)}</ul></Section>}
            {!!d.kpis?.length && (
              <Section tone="mist">
                <h2 className="t-h2">Les indicateurs à suivre</h2>
                <dl className="mt-10 border-t border-ink/15">{d.kpis.map((k) => <div key={k.name} className="grid gap-1 border-b border-ink/15 py-5 md:grid-cols-[1fr_2fr] md:gap-14"><dt className="font-display text-lg font-semibold tracking-tight">{k.name}</dt><dd className="leading-relaxed text-steel">{k.description}</dd></div>)}</dl>
              </Section>
            )}
            <UseCaseLinks items={pick(items, 'usecase', d.useCases)} title="Cas d'usage pour votre secteur" />
            {!!d.technologies?.length && <Section tight className="pt-0 md:pt-0"><h2 className="t-h2">Technologies pertinentes</h2><TechList items={d.technologies} className="mt-8" /><TextLink href="/technologies" className="mt-7 text-electric">Voir notre écosystème</TextLink></Section>}
            <OfferLinks offers={offers} title="Offres associées" />
            <CtaBand title={cta} text="Un premier échange permet de situer vos priorités et de dire franchement ce qui vaut la peine d'être lancé." label="Échanger avec un expert" href={href} secondary={<Cta href="/diagnostic-data-ia" variant="outline-light">Évaluer ma maturité</Cta>} />
          </>
        );
      }}
    </SectorGate>
  );
}
