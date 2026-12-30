import type { ReactNode } from 'react';
import { Link, useParams } from 'wouter';
import { STATIC_SEO, type OfferData } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { pick, useAllItems, useItems } from '../lib/content';
import { Chain, INDUSTRY_CHAIN, SapArchitecture } from '../components/Chain';
import { ContentGate, EditorialSections } from '../components/content-page';
import { Breadcrumb, Cta, CtaBand, FaqBlock, Img, OfferLinks, PageHero, Reveal, Section, TechList, TextLink, contactFor, type Crumb } from '../components/ui';

const OfferGate = ContentGate<OfferData>;

export function OffersPage() {
  useSeo(STATIC_SEO['/offres'].title, STATIC_SEO['/offres'].description, '/offres');
  const { items } = useItems('offer');
  return (
    <>
      <PageHero crumbs={[['Offres']]} title="Conseiller, construire, faire durer." lede="Neuf pôles d'expertise pour couvrir toute la chaîne de valeur : la stratégie au comité de direction, l'architecture, l'ingénierie, puis le maintien en conditions opérationnelles.">
        <Cta href="/contact">Parlons de votre projet</Cta>
      </PageHero>
      <Section>
        <ul className="grid gap-x-10 gap-y-16 md:grid-cols-6 md:gap-y-24">
          {items.map((o, i) => (
            <li key={o.slug} className={cn(i === 0 ? 'md:col-span-6' : i % 4 === 1 || i % 4 === 0 ? 'md:col-span-4' : 'md:col-span-2')}>
              <Link href={`/offres/${o.slug}`} className={cn('group block', i === 0 && 'grid gap-7 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14')} data-testid={`link-offer-${o.slug}`}>
                <Img src={o.meta.image} eager={i === 0} className={cn(i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3] md:aspect-auto md:h-[21rem]', '[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.03]')} />
                <div className={i === 0 ? '' : 'mt-5'}>
                  <h2 className={cn('font-display font-semibold tracking-[-0.025em] transition-colors group-hover:text-electric', i === 0 ? 'text-3xl md:text-4xl' : 'text-2xl leading-tight')}><span className="mr-3 text-electric">{o.meta.number}</span>{o.title}</h2>
                  <p className="mt-3 max-w-[60ch] leading-relaxed text-steel">{o.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Vous hésitez sur le point de départ ?" text="Le diagnostic en ligne situe votre maturité et propose les premières priorités, sans demander vos coordonnées." label="Faire le diagnostic" href="/diagnostic-data-ia" secondary={<Cta href="/contact" variant="outline-light">Échanger avec un expert</Cta>} />
    </>
  );
}

/** Opening with a full-height photograph bleeding off the right edge. */
export function PhotoHero({ crumbs, title, lede, image, cta, href, secondary }: { crumbs: Crumb[]; title: string; lede?: string; image?: string; cta: string; href: string; secondary?: ReactNode }) {
  return (
    <section className="on-navy relative overflow-hidden bg-navy text-mist">
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[42%]">
        <Img src={image} eager className="hidden size-full lg:block [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]" />
      </div>
      <div className="shell relative pb-14 pt-8 md:pt-12 lg:pb-28">
        <Breadcrumb items={crumbs} dark />
        <div className="mt-10 lg:mt-20 lg:w-[56%] lg:pr-6">
          <h1 className="t-h1" data-testid="text-page-title">{title}</h1>
          {lede && <p className="t-lede mt-7 max-w-[58ch] text-frost">{lede}</p>}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Cta href={href} testId="link-page-hero-cta">{cta}</Cta>{secondary}</div>
        </div>
      </div>
      <Img src={image} eager className="aspect-[16/10] lg:hidden" />
    </section>
  );
}

export function OfferPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { items } = useAllItems();
  return (
    <OfferGate key={slug} type="offer" slug={slug}>
      {(item) => {
        const d = item.data;
        const cta = d.ctaLabel || (slug === 'sap-enterprise-data' ? 'Étudier la modernisation de mon environnement SAP' : 'Parlons de votre projet');
        const related = pick(items, 'offer', d.relatedOffers).filter((o) => o.slug !== slug);
        return (
          <>
            <PhotoHero crumbs={[['Offres', '/offres'], [d.shortTitle || item.title]]} title={d.heroTitle || item.title} lede={d.heroLede || item.summary} image={d.image} cta={cta} href={contactFor(slug)} />

            {!!d.stakes?.length && (
              <Section>
                <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
                  <h2 className="t-h2">Vos enjeux</h2>
                  <ul>{d.stakes.map((s) => <li key={s} className="border-t border-line py-5 font-display text-[clamp(1.15rem,1.8vw,1.55rem)] font-medium leading-snug tracking-[-0.015em] first:border-t-0 first:pt-1">{s}</li>)}</ul>
                </div>
              </Section>
            )}

            {!!d.challenges?.length && (
              <Section tone="mist" tight>
                <h2 className="t-h2 max-w-[24ch]">Ce que nous rencontrons sur le terrain</h2>
                <dl className="mt-10 grid gap-x-14 md:grid-cols-2">
                  {d.challenges.map((c) => <div key={c.title} className="border-t-2 border-ink/80 pb-9 pt-5"><dt className="t-h3">{c.title}</dt><dd className="mt-2 leading-relaxed text-steel">{c.text}</dd></div>)}
                </dl>
              </Section>
            )}

            {!!d.services?.length && (
              <Section>
                <h2 className="t-h2">Nos prestations</h2>
                <div className="mt-10 border-t border-line">
                  {d.services.map((g) => (
                    <div key={g.title} className="grid gap-5 border-b border-line py-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
                      <h3 className="t-h3">{g.title}</h3>
                      <ul className="grid gap-x-12 gap-y-2.5 sm:grid-cols-2">{g.items.map((s) => <li key={s} className="tick leading-relaxed">{s}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {slug === 'sap-enterprise-data' && (
              <Section tone="navy"><h2 className="t-h2 max-w-[22ch]">Plusieurs architectures possibles, selon votre point de départ</h2><p className="t-lede mb-10 mt-5 max-w-[60ch] text-frost">Choisissez un scénario, puis explorez chaque couche.</p><SapArchitecture /></Section>
            )}
            {slug === 'industrie-4-0' && (
              <Section tone="navy">
                <h2 className="t-h2 max-w-[22ch]">Du capteur à la décision, couche par couche</h2>
                <div className="mt-12"><Chain id="industrie" dark nodes={INDUSTRY_CHAIN} label="Chaîne de la donnée industrielle" /></div>
                <p className="mt-12 max-w-[74ch] leading-relaxed text-frost"><strong className="font-semibold text-mist">Sécurité industrielle.</strong> L'aide à la décision reste séparée des systèmes de contrôle critiques. Aucune recommandation d'un modèle ne modifie une boucle de sécurité.</p>
              </Section>
            )}

            <EditorialSections sections={d.extraSections} start={1} />

            {!!d.methodology?.length && (
              <Section tone="navy-2">
                <h2 className="t-h2">Notre méthode</h2>
                <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-flow-col xl:auto-cols-fr xl:grid-cols-none">
                  {d.methodology.map((m, i) => (
                    <li key={m.title} className="relative border-t-2 border-electric pt-6">
                      <span aria-hidden className="absolute -top-[7px] left-0 size-3 rotate-45 bg-electric-soft" />
                      <h3 className="t-h3">{i + 1}. {m.title}</h3><p className="mt-2.5 leading-relaxed text-frost">{m.text}</p>
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            <Section>
              <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
                {!!d.deliverables?.length && <div><h2 className="t-h2">Ce que vous recevez</h2><ul className="mt-8 space-y-3.5">{d.deliverables.map((x) => <li key={x} className="tick text-[1.05rem] leading-relaxed">{x}</li>)}</ul></div>}
                {!!d.technologies?.length && <div><h2 className="t-h2">Technologies associées</h2><TechList items={d.technologies} className="mt-8" /><TextLink href="/technologies" className="mt-8 text-electric">Notre écosystème technologique</TextLink></div>}
              </div>
            </Section>

            {!!d.examples?.length && (
              <Section tone="mist">
                <h2 className="t-h2">Trois exemples de cas d'usage</h2>
                <p className="mt-4 text-steel">Exemples illustratifs, sans référence à un client.</p>
                <ol className="mt-10">
                  {d.examples.map((e) => (
                    <li key={e.title}><Reveal className="grid gap-3 border-t border-ink/15 py-8 lg:grid-cols-[1fr_1.4fr_auto] lg:gap-14">
                      <h3 className="t-h3">{e.title}</h3><p className="leading-relaxed text-steel">{e.text}</p>
                      <div className="lg:w-36">{e.useCaseSlug && pick(items, 'usecase', [e.useCaseSlug]).length > 0 && <TextLink href={`/cas-usage/${e.useCaseSlug}`} className="text-electric">Voir la fiche</TextLink>}</div>
                    </Reveal></li>
                  ))}
                </ol>
              </Section>
            )}

            {!!d.benefits?.length && (
              <Section>
                <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
                  <div><h2 className="t-h2">Bénéfices attendus</h2><dl className="mt-9 grid gap-x-12 gap-y-9 sm:grid-cols-2">{d.benefits.map((b) => <div key={b.title}><dt className="t-h3 text-electric-deep">{b.title}</dt><dd className="mt-2 leading-relaxed text-steel">{b.text}</dd></div>)}</dl></div>
                  <aside className="self-start bg-navy p-8 text-mist on-navy md:p-10"><h2 className="font-display text-2xl font-semibold leading-snug tracking-tight">Parlons de votre contexte.</h2><p className="mt-4 leading-relaxed text-frost">Votre demande arrivera avec le sujet « {d.shortTitle || item.title} » déjà renseigné.</p><Cta href={contactFor(slug)} className="mt-7 w-full" testId="link-offer-aside-cta">{cta}</Cta></aside>
                </div>
              </Section>
            )}
            <FaqBlock items={d.faq} />
            <OfferLinks offers={related.length ? related : items.filter((o) => o.type === 'offer' && o.slug !== slug).slice(0, 4)} title="Expertises complémentaires" />
            <CtaBand title={cta} text="Quelques lignes suffisent : votre contexte, vos contraintes, votre échéance." label="Écrire à l'équipe" href={contactFor(slug)} secondary={<Cta href="/diagnostic-data-ia" variant="outline-light">Évaluer ma maturité</Cta>} />
          </>
        );
      }}
    </OfferGate>
  );
}
