import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'wouter';
import { SOLUTION_TYPES, STATIC_SEO, USE_CASE_FUNCTIONS, USE_CASE_SECTORS, type UseCaseData } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { pick, useAllItems, useItems } from '../lib/content';
import { ContentGate } from '../components/content-page';
import { Cta, CtaBand, ErrorState, OfferLinks, PageHero, Section, TechList, buttonClass, contactFor } from '../components/ui';

const UseCaseGate = ContentGate<UseCaseData>;

type Key = 'secteur' | 'fonction' | 'technologie' | 'solution';
const EMPTY: Record<Key, string> = { secteur: '', fonction: '', technologie: '', solution: '' };
const LABELS: Record<Key, string> = { secteur: 'Secteur', fonction: 'Fonction métier', technologie: 'Technologie', solution: 'Type de solution' };

export function UseCasesPage() {
  useSeo(STATIC_SEO['/cas-usage'].title, STATIC_SEO['/cas-usage'].description, '/cas-usage');
  const { items, isError, isLoading, refetch } = useItems('usecase');
  const [f, setF] = useState(EMPTY);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next = { ...EMPTY };
    for (const k of Object.keys(EMPTY) as Key[]) next[k] = q.get(k) ?? '';
    if (Object.values(next).some(Boolean)) setF(next);
  }, []);
  const update = (next: Record<Key, string>) => {
    setF(next);
    const q = new URLSearchParams(Object.entries(next).filter(([, v]) => v)).toString();
    window.history.replaceState(window.history.state, '', window.location.pathname + (q ? `?${q}` : ''));
  };

  const techs = useMemo(() => [...new Set(items.flatMap((i) => i.meta.technologies ?? []))].sort((a, b) => a.localeCompare(b, 'fr')), [items]);
  const options: Record<Key, string[]> = { secteur: USE_CASE_SECTORS, fonction: USE_CASE_FUNCTIONS, technologie: techs, solution: SOLUTION_TYPES };
  const list = items.filter(({ meta: m }) =>
    (!f.secteur || m.sectors?.includes(f.secteur)) && (!f.fonction || m.functions?.includes(f.fonction)) &&
    (!f.technologie || m.technologies?.includes(f.technologie)) && (!f.solution || m.solutionType === f.solution));
  const filtered = Object.values(f).some(Boolean);

  return (
    <>
      <PageHero crumbs={[["Cas d'usage"]]} title="Une bibliothèque pour passer de l'idée au plan." lede="Contexte, architecture, données nécessaires, étapes et indicateurs : chaque fiche décrit comment nous aborderions le sujet." />
      <Section tight className="pt-0 md:pt-0">
        <div className="relative z-10 -mx-1 -mt-8 bg-background p-5 shadow-[0_18px_40px_-22px_rgb(7_21_38/0.45)] md:p-7">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(LABELS) as Key[]).map((k) => (
              <label key={k} className="block text-sm font-semibold">{LABELS[k]}
                <select value={f[k]} onChange={(e) => update({ ...f, [k]: e.target.value })} className={cn('field mt-1.5 font-normal', f[k] && 'border-electric')} data-testid={`select-filter-${k}`}>
                  <option value="">Tous</option>
                  {options[k].map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
          </div>
        </div>
        <div className="mb-3 mt-10 flex min-h-12 flex-wrap items-center justify-between gap-4">
          <p aria-live="polite" className="font-semibold" data-testid="text-usecase-count">{list.length} {list.length > 1 ? 'fiches' : 'fiche'}</p>
          {filtered && <button type="button" onClick={() => update(EMPTY)} className="link-line py-1 font-semibold text-electric-deep" data-testid="button-reset-filters">Effacer les filtres</button>}
        </div>
        <p className="mb-8 max-w-[72ch] text-steel">Ces contenus sont des exemples de cas d'usage. Ils ne présentent ni clients, ni résultats obtenus par Beaver Data Group.</p>
        {isLoading && <div role="status" aria-label="Chargement des fiches" className="space-y-px">{[0, 1, 2, 3].map((i) => <div key={i} className="h-28 animate-pulse bg-mist" />)}</div>}
        {list.length > 0 && (
          <ul className="border-t border-line">
            {list.map((u) => (
              <li key={u.slug} className="border-b border-line">
                <Link href={`/cas-usage/${u.slug}`} className="group grid gap-x-12 gap-y-3 py-8 lg:grid-cols-[1.2fr_1fr_1.5rem]" data-testid={`link-usecase-${u.slug}`}>
                  <span><span className="text-sm font-medium text-teal-deep">{u.meta.solutionType}</span><span className="mt-1 block font-display text-xl font-semibold leading-snug tracking-[-0.02em] group-hover:text-electric md:text-2xl">{u.title}</span></span>
                  <span><span className="line-clamp-3 block leading-relaxed text-steel">{u.summary}</span><span className="mt-3 block text-sm text-ink">{u.meta.sectors?.join(', ')}</span></span>
                  <ArrowUpRight aria-hidden className="hidden size-5 text-electric lg:block" />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {!isLoading && !isError && list.length === 0 && (
          <div className="bg-mist p-8 md:p-14"><h2 className="t-h3">Aucune fiche ne réunit ces critères.</h2><p className="mt-2 max-w-[56ch] text-steel">Élargissez un filtre, ou décrivez-nous le sujet : l'absence de fiche ne veut pas dire que nous ne savons pas le traiter.</p>
            <div className="mt-6 flex flex-wrap gap-3">{filtered && <button type="button" onClick={() => update(EMPTY)} className={buttonClass()}>Voir toutes les fiches</button>}<Cta href="/contact" variant="outline">Décrire mon besoin</Cta></div></div>
        )}
      </Section>
      {isError && !items.length && <ErrorState onRetry={() => void refetch()} />}
      <CtaBand title="Vous avez un cas d'usage en tête ?" text="Nous vous aidons à vérifier sa valeur, sa faisabilité et les données qu'il exige." />
    </>
  );
}

export function UseCasePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { items } = useAllItems();
  return (
    <UseCaseGate key={slug} type="usecase" slug={slug}>
      {(item) => {
        const d = item.data;
        const offers = pick(items, 'offer', d.relatedOffers);
        const facts: [string, string | undefined][] = [['Secteurs', d.sectors?.join(', ')], ['Fonctions', d.functions?.join(', ')], ['Solution', d.solutionType]];
        return (
          <>
            <PageHero tone="mist" crumbs={[["Cas d'usage", '/cas-usage'], [item.title]]} title={item.title} lede={item.summary}
              visual={<div className="self-end"><dl className="border-t-2 border-ink">{facts.map(([k, v]) => v && <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/15 py-4"><dt className="text-steel">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl><p className="bg-navy px-5 py-4 text-sm leading-relaxed text-mist">Exemple de cas d'usage. Cette fiche ne décrit pas une mission réalisée pour un client.</p></div>} />
            <Section>
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                {d.context && <div><h2 className="t-h2">Contexte métier</h2><p className="mt-5 text-[1.07rem] leading-[1.75] text-steel">{d.context}</p></div>}
                {d.problem && <div><h2 className="t-h2">Problématique</h2><p className="mt-5 text-[1.07rem] leading-[1.75] text-steel">{d.problem}</p></div>}
              </div>
              {d.solution && <div className="mt-20 border-l-[4px] border-electric pl-6 md:pl-12"><h2 className="t-h2">Solution proposée</h2><p className="mt-5 max-w-[70ch] text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.65]">{d.solution}</p></div>}
            </Section>
            {!!d.architecture?.length && (
              <Section tone="navy">
                <h2 className="t-h2">Architecture technique</h2>
                <ol className="mt-12">
                  {d.architecture.map((a, i) => (
                    <li key={a.layer} className="relative grid gap-1 pb-9 pl-12 last:pb-0 md:grid-cols-[1fr_2fr] md:gap-12">
                      {i < d.architecture!.length - 1 && <span aria-hidden className="absolute bottom-0 left-[0.7rem] top-6 w-0.5 bg-electric" />}
                      <span aria-hidden className="absolute left-[0.2rem] top-1.5 size-[1.1rem] rotate-45 border-2 border-electric-soft bg-electric" />
                      <h3 className="t-h3">{a.layer}</h3><p className="leading-relaxed text-frost">{a.detail}</p>
                    </li>
                  ))}
                </ol>
              </Section>
            )}
            <Section>
              <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
                {!!d.dataNeeded?.length && <div><h2 className="t-h2">Données nécessaires</h2><ul className="mt-7 space-y-3">{d.dataNeeded.map((x) => <li key={x} className="tick leading-relaxed">{x}</li>)}</ul></div>}
                {!!d.steps?.length && <div><h2 className="t-h2">Mise en œuvre</h2><ol className="mt-7">{d.steps.map((s, i) => <li key={s.title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-6"><span className="font-display text-lg font-semibold text-electric">{i + 1}</span><div><h3 className="t-h3">{s.title}</h3><p className="mt-1.5 leading-relaxed text-steel">{s.text}</p></div></li>)}</ol></div>}
              </div>
            </Section>
            <Section tone="mist">
              <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
                {!!d.benefits?.length && <div><h2 className="t-h2">Bénéfices attendus</h2><ul className="mt-7 space-y-3.5">{d.benefits.map((x) => <li key={x} className="tick text-[1.05rem] leading-relaxed">{x}</li>)}</ul></div>}
                {!!d.kpis?.length && <div><h2 className="t-h2">Indicateurs de succès</h2><ul className="mt-7 border-t border-ink/15">{d.kpis.map((x) => <li key={x} className="border-b border-ink/15 py-3.5 font-medium">{x}</li>)}</ul></div>}
              </div>
              {!!d.technologies?.length && <div className="mt-16"><h2 className="t-h3">Technologies mobilisables</h2><TechList items={d.technologies} className="mt-5" /></div>}
            </Section>
            <OfferLinks tone="white" offers={offers} title="Offres associées" />
            <CtaBand title="Ce sujet vous concerne ?" text="Nous pouvons évaluer sa faisabilité chez vous, à partir de vos données et de vos systèmes." label="Étudier ce cas d'usage" href={contactFor(offers[0]?.slug)} secondary={<Cta href="/cas-usage" variant="outline-light">Voir les autres fiches</Cta>} />
          </>
        );
      }}
    </UseCaseGate>
  );
}
