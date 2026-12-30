import type { ReactNode } from 'react';
import type { LegalInfo } from '@workspace/api-client-react';
import type { PageData } from '@workspace/content';
import { asset, pick, useAllItems, useItems, useSite } from '../lib/content';
import { ContentGate, EditorialSections } from '../components/content-page';
import { Mark } from '../components/Logo';
import { FranceMarocMap, KeyFigures } from '../components/visuals';
import { Cta, CtaBand, FaqBlock, Img, OfferLinks, PageHero, Section, TextLink } from '../components/ui';
import { EcosystemList } from './TechSectors';

const PageGate = ContentGate<PageData>;

function Tail({ data, cta, href = '/contact', title }: { data: Partial<PageData>; cta: string; href?: string; title: string }) {
  const { items } = useAllItems();
  return (
    <>
      <FaqBlock items={data.faq} />
      <OfferLinks offers={pick(items, 'offer', data.relatedOffers)} title="Nos expertises liées" />
      <CtaBand title={title} label={data.ctaLabel || cta} href={href} />
    </>
  );
}

export function AboutPage() {
  return (
    <PageGate type="page" slug="a-propos">
      {(item) => (
        <>
          <PageHero crumbs={[['À propos']]} title={item.data.heroTitle || item.title} lede={item.data.heroLede || item.summary}>
            <Cta href="/contact">Parlons de votre projet</Cta><Cta href="/notre-fondateur" variant="outline-light">Notre fondateur</Cta>
          </PageHero>
          <div className="bg-[linear-gradient(to_bottom,#071526_50%,transparent_50%)]"><div className="shell"><Img src={item.data.image || '/images/site/a-propos.webp'} alt="Ingénieurs et dirigeant sur une passerelle au-dessus d'un atelier" eager className="aspect-[4/3] md:aspect-[21/9]" /></div></div>
          <EditorialSections sections={item.data.sections} />
          <Section tone="navy" tight><p className="t-h1 max-w-[18ch]">Data. Intelligence. Impact.</p><div className="mt-8 flex flex-wrap gap-x-10 gap-y-2"><TextLink href="/france-maroc">Le modèle France-Maroc</TextLink><TextLink href="/partenaires">Notre écosystème</TextLink><TextLink href="/carrieres">Nous rejoindre</TextLink></div></Section>
          <Tail data={item.data} cta="Échanger avec un expert" title="Faisons connaissance autour de votre projet." />
        </>
      )}
    </PageGate>
  );
}

function FounderVisual({ photo }: { photo?: string }) {
  if (photo) return <img src={asset(photo)} alt="Reda Boutaa, fondateur et CEO de Beaver Data Group" width={900} height={1125} fetchPriority="high" className="aspect-[4/5] w-full max-w-[30rem] justify-self-end object-cover" />;
  return (
    <div aria-hidden className="relative hidden aspect-[4/5] w-full max-w-[30rem] overflow-hidden bg-electric justify-self-end sm:block">
      <span className="absolute -left-3 -top-8 font-display text-[17rem] font-extrabold leading-none tracking-[-0.09em] text-[#fdfeff]">R</span>
      <span className="absolute -bottom-7 -right-1 font-display text-[17rem] font-extrabold leading-none tracking-[-0.09em] text-navy">B</span>
      <svg viewBox="0 0 400 500" className="absolute inset-0 size-full" fill="none" stroke="#9db6ff" strokeWidth="1.5"><path d="M0 500 400 0M0 250 200 500M200 0l200 250M0 250 200 0M200 500 400 250" opacity=".55" /></svg>
      <Mark white className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

export function FounderPage() {
  const site = useSite();
  return (
    <PageGate type="page" slug="notre-fondateur">
      {(item) => (
        <>
          <PageHero crumbs={[['Notre fondateur']]} title={item.data.heroTitle || 'Reda Boutaa'} lede={item.data.heroLede || item.summary} visual={<FounderVisual photo={site?.founderPhotoUrl} />}>
            <Cta href="/contact">Échanger avec Reda Boutaa</Cta>
          </PageHero>
          {!!site?.keyFigures?.length && (
            <Section>
              <h2 className="t-h2 max-w-[18ch]">L'expérience de notre fondateur en chiffres</h2>
              <p className="mb-14 mt-5 max-w-[68ch] leading-relaxed text-steel">Indicateurs issus de son parcours professionnel, dans ses fonctions passées ou actuelles. Les organisations citées sont des employeurs, non des clients de Beaver Data Group, et les équipes managées ne sont pas des salariés du cabinet.</p>
              <KeyFigures figures={site.keyFigures} />
            </Section>
          )}
          <EditorialSections sections={item.data.sections} start={1} />
          <Tail data={item.data} cta="Prendre contact" title="Un échange direct, de décideur à décideur." />
        </>
      )}
    </PageGate>
  );
}

export function FranceMarocPage() {
  return (
    <PageGate type="page" slug="france-maroc">
      {(item) => (
        <>
          <PageHero crumbs={[['France & Maroc']]} title={item.data.heroTitle || 'Une expertise internationale, une proximité opérationnelle.'} lede={item.data.heroLede || item.summary} visual={<FranceMarocMap />}>
            <Cta href="/contact?expertise=managed-services">Construire mon équipe projet</Cta>
          </PageHero>
          <EditorialSections sections={item.data.sections} />
          <div className="shell pb-20"><Img src={item.data.image || '/images/site/france-maroc.webp'} alt="Navire marchand dans un détroit au lever du jour" className="aspect-[4/3] md:aspect-[21/9]" /></div>
          <Tail data={item.data} cta="Parler de mon besoin" href="/contact?expertise=managed-services" title="Quelle part de votre projet confier à une équipe dédiée ?" />
        </>
      )}
    </PageGate>
  );
}

export function PartnersPage() {
  const { items } = useItems('partner');
  return (
    <PageGate type="page" slug="partenaires">
      {(item) => (
        <>
          <PageHero tone="mist" crumbs={[['Partenaires']]} title={item.data.heroTitle || item.title} lede={item.data.heroLede || item.summary} />
          {items.length > 0 && <Section><h2 className="t-h2 mb-10">Notre écosystème technologique</h2><EcosystemList partners={items} /><p className="mt-8 max-w-[72ch] text-steel">Un statut de partenaire n'apparaît ici que lorsqu'il est documenté. Sans mention, il s'agit d'une technologie que nous mettons en œuvre.</p></Section>}
          <EditorialSections sections={item.data.sections} start={1} />
          <Tail data={item.data} cta="Proposer un partenariat" title="Éditeur, intégrateur, école : construisons ensemble." />
        </>
      )}
    </PageGate>
  );
}

export function CareersPage() {
  return (
    <PageGate type="page" slug="carrieres">
      {(item) => (
        <>
          <PageHero crumbs={[['Carrières']]} title={item.data.heroTitle || item.title} lede={item.data.heroLede || item.summary} visual={<Img src={item.data.image || '/images/site/carrieres.webp'} alt="Équipe d'ingénieurs autour d'un schéma d'architecture" eager className="aspect-[4/3] [clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]" />}>
            <Cta href="/contact?objet=Candidature">Proposer ma candidature</Cta>
          </PageHero>
          <EditorialSections sections={item.data.sections} />
          <Tail data={item.data} cta="Écrire à l'équipe" href="/contact?objet=Candidature" title="Vous aimez que les choses tiennent ?" />
        </>
      )}
    </PageGate>
  );
}

const LEGAL: [keyof LegalInfo, string][] = [
  ['companyName', 'Raison sociale'], ['legalForm', 'Forme juridique'], ['capital', 'Capital social'], ['siren', 'SIREN'], ['siret', 'SIRET'], ['vatNumber', 'TVA intracommunautaire'], ['headOffice', 'Siège social'],
  ['publicationDirector', 'Directeur de la publication'], ['publicationContact', 'Contact de la publication'], ['hostingProvider', 'Hébergeur'], ['hostingAddress', "Adresse de l'hébergeur"],
];

function LegalIdentity() {
  const site = useSite();
  const rows = LEGAL.flatMap(([k, l]) => (site?.legal?.[k] ? [[l, site.legal[k]]] : []));
  if (site?.contactEmail) rows.push(['E-mail', site.contactEmail]);
  if (site?.phone) rows.push(['Téléphone', site.phone]);
  if (!rows.length) return null;
  return (
    <div className="mb-14">
      <h2 className="t-h3 mb-4">Identité</h2>
      <dl className="border-t border-ink/20">{rows.map(([l, v]) => <div key={l} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[15rem_1fr]"><dt className="text-steel">{l}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
    </div>
  );
}

function CookieState() {
  return (
    <div className="mb-14 bg-navy p-7 text-mist md:p-9">
      <h2 className="font-display text-2xl font-semibold tracking-tight">Aucun traceur non essentiel n'est actif.</h2>
      <p className="mt-3 leading-relaxed text-frost">Il n'y a donc aucun choix à enregistrer. Pendant votre visite, votre navigateur conserve dans un espace temporaire la page d'origine et les paramètres de campagne de votre lien d'arrivée. Ces informations ne nous parviennent que si vous envoyez le formulaire de contact, et elles disparaissent à la fermeture de l'onglet.</p>
    </div>
  );
}

export function LegalPage({ slug }: { slug: 'mentions-legales' | 'politique-confidentialite' | 'gestion-cookies' }) {
  const site = useSite();
  const extra: Record<string, ReactNode> = {
    'mentions-legales': <LegalIdentity />,
    'politique-confidentialite': <LegalIdentity />,
    'gestion-cookies': <CookieState />,
  };
  return (
    <PageGate key={slug} type="page" slug={slug}>
      {(item) => (
        <>
          <PageHero tone="mist" crumbs={[[item.title]]} title={item.data.heroTitle || item.title} lede={item.data.heroLede || item.summary} />
          <div className="shell py-16 md:py-24">
            <div className="max-w-[50rem]">
              {extra[slug]}
              {item.data.sections?.map((s) => (
                <section key={s.title} className="mb-12">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.022em]">{s.title}</h2>
                  {s.intro && <p className="mt-4 leading-[1.75] text-steel">{s.intro}</p>}
                  {s.paragraphs?.map((p) => <p key={p} className="mt-4 leading-[1.75] text-steel">{p}</p>)}
                  {!!s.bullets?.length && <ul className="mt-5 space-y-2.5">{s.bullets.map((b) => <li key={b} className="tick leading-relaxed">{b}</li>)}</ul>}
                  {s.items?.map((i) => <div key={i.title} className="mt-6"><h3 className="t-h3">{i.title}</h3><p className="mt-1.5 leading-[1.75] text-steel">{i.text}</p></div>)}
                </section>
              ))}
              {slug === 'politique-confidentialite' && !!site?.retentionMonths && <p className="border-t border-line pt-6 leading-relaxed">Durée de conservation des demandes reçues par le site : <strong>{site.retentionMonths} mois</strong>.</p>}
              <div className="mt-8"><TextLink href="/contact" className="text-electric">Une question sur ces informations</TextLink></div>
            </div>
          </div>
        </>
      )}
    </PageGate>
  );
}
