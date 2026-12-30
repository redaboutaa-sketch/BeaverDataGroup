import { useState } from 'react';
import { Link, useParams } from 'wouter';
import { STATIC_SEO, type ArticleData } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { frDate, pick, useAllItems, useItems } from '../lib/content';
import { ContentGate } from '../components/content-page';
import { Breadcrumb, CtaBand, ErrorState, FaqBlock, OfferLinks, PageHero, Section, contactFor } from '../components/ui';

const ArticleGate = ContentGate<ArticleData>;

const anchor = (i: number) => `partie-${i + 1}`;

export function InsightsPage() {
  useSeo(STATIC_SEO['/insights'].title, STATIC_SEO['/insights'].description, '/insights');
  const { items, isError, isLoading, refetch } = useItems('article');
  const [cat, setCat] = useState('');
  const cats = [...new Set(items.flatMap((i) => i.meta.category ?? []))];
  const [first, ...rest] = items.filter((i) => !cat || i.meta.category === cat);
  return (
    <>
      <PageHero crumbs={[['Insights']]} title="Des réponses utiles, sources à l'appui." lede="Guides et analyses pour les dirigeants, DSI et responsables Data qui doivent trancher." />
      <Section tight>
        {cats.length > 1 && (
          <div role="group" aria-label="Filtrer par thème" className="mb-12 flex flex-wrap gap-2">
            {['', ...cats].map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('min-h-11 rounded-[3px] border px-4 text-[0.95rem] font-medium transition-colors', cat === c ? 'border-navy bg-navy text-mist' : 'border-line text-steel hover:border-ink hover:text-ink')} data-testid={`button-category-${c || 'tous'}`}>{c || 'Tous les thèmes'}</button>)}
          </div>
        )}
        {isLoading && <div role="status" aria-label="Chargement des articles" className="h-72 animate-pulse bg-mist" />}
        {!isLoading && !isError && !first && <div className="bg-mist p-10"><h2 className="t-h3">Les premiers articles arrivent.</h2><p className="mt-2 text-steel">En attendant, la bibliothèque de cas d'usage détaille notre manière de travailler.</p><Link href="/cas-usage" className="link-line mt-4 inline-block font-semibold text-electric-deep">Consulter les cas d'usage</Link></div>}
        {first && (
          <Link href={`/insights/${first.slug}`} className="group grid gap-6 border-t-2 border-ink pt-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16" data-testid={`link-article-${first.slug}`}>
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.6rem)] font-semibold leading-[1.07] tracking-[-0.035em] group-hover:text-electric">{first.title}</h2>
            <div><p className="text-sm text-steel">{[first.meta.category, frDate(first.meta.publishedAt), first.meta.readingMinutes ? `${first.meta.readingMinutes} min de lecture` : ''].filter(Boolean).join(', ')}</p><p className="mt-3 text-lg leading-relaxed text-steel">{first.summary}</p></div>
          </Link>
        )}
        <ul className="mt-16 grid gap-x-14 md:grid-cols-2">
          {rest.map((a) => (
            <li key={a.slug} className="border-t border-line py-8">
              <Link href={`/insights/${a.slug}`} className="group block" data-testid={`link-article-${a.slug}`}>
                <p className="text-sm text-steel">{[a.meta.category, frDate(a.meta.publishedAt), a.meta.readingMinutes ? `${a.meta.readingMinutes} min` : ''].filter(Boolean).join(', ')}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-[-0.022em] group-hover:text-electric">{a.title}</h2>
                <p className="mt-2.5 line-clamp-3 leading-relaxed text-steel">{a.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      {isError && !items.length && <ErrorState onRetry={() => void refetch()} />}
      <CtaBand title="Une question que nous n'avons pas traitée ?" label="Nous la poser" />
    </>
  );
}

export function ArticlePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { items } = useAllItems();
  return (
    <ArticleGate key={slug} type="article" slug={slug}>
      {(item) => {
        const d = item.data;
        const sections = d.sections ?? [];
        const offers = pick(items, 'offer', d.relatedOffers);
        const more = pick(items, 'article', d.relatedArticles);
        return (
          <>
            <article>
              <header className="bg-mist">
                <div className="shell pb-14 pt-8 md:pb-20 md:pt-12">
                  <Breadcrumb items={[['Insights', '/insights'], [item.title]]} />
                  <h1 className="t-h1 mt-10 max-w-[24ch] md:mt-16" data-testid="text-page-title">{item.title}</h1>
                  <p className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-steel">
                    {d.author && <span className="font-semibold text-ink">{d.author}</span>}
                    {d.publishedAt && <span>Publié le <time dateTime={d.publishedAt}>{frDate(d.publishedAt)}</time></span>}
                    {d.updatedAt && d.updatedAt !== d.publishedAt && <span>Mis à jour le <time dateTime={d.updatedAt}>{frDate(d.updatedAt)}</time></span>}
                    {d.readingMinutes && <span>{d.readingMinutes} min de lecture</span>}
                  </p>
                </div>
              </header>
              <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[17rem_minmax(0,46rem)] lg:gap-24">
                <nav aria-label="Sommaire" className="lg:sticky lg:top-28 lg:self-start">
                  <h2 className="font-display font-semibold">Sommaire</h2>
                  <ol className="mt-4 border-l-2 border-line">{sections.map((s, i) => <li key={s.heading}><a href={`#${anchor(i)}`} className="-ml-0.5 block border-l-2 border-transparent py-2 pl-4 text-[0.93rem] leading-snug text-steel transition-colors hover:border-electric hover:text-ink">{s.heading}</a></li>)}</ol>
                </nav>
                <div>
                  {d.keyAnswer && <div className="mb-14 bg-navy p-7 text-mist md:p-10"><h2 className="font-semibold text-teal">La réponse courte</h2><p className="mt-3 font-display text-[clamp(1.15rem,1.7vw,1.45rem)] font-medium leading-[1.5] tracking-[-0.012em]">{d.keyAnswer}</p></div>}
                  {sections.map((s, i) => (
                    <section key={s.heading} id={anchor(i)} className="mb-14">
                      <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.15rem)] font-semibold leading-tight tracking-[-0.028em]">{s.heading}</h2>
                      {s.paragraphs?.map((p) => <p key={p} className="mt-5 text-[1.08rem] leading-[1.8] text-[#33424f]">{p}</p>)}
                      {!!s.bullets?.length && <ul className="mt-6 space-y-3">{s.bullets.map((b) => <li key={b} className="tick leading-relaxed">{b}</li>)}</ul>}
                      {s.subsections?.map((x) => <div key={x.heading} className="mt-9"><h3 className="t-h3">{x.heading}</h3>{x.paragraphs.map((p) => <p key={p} className="mt-3 text-[1.08rem] leading-[1.8] text-[#33424f]">{p}</p>)}</div>)}
                    </section>
                  ))}
                  {d.comparison && (
                    <div className="mb-14 overflow-x-auto" tabIndex={0} role="region" aria-label={d.comparison.caption}>
                      <table className="w-full min-w-[38rem] border-collapse text-left text-[0.97rem]">
                        <caption className="mb-4 text-left font-display text-xl font-semibold tracking-tight">{d.comparison.caption}</caption>
                        <thead><tr>{d.comparison.columns.map((c) => <th key={c} scope="col" className="border-b-2 border-ink px-4 py-3 align-bottom font-semibold first:pl-0">{c}</th>)}</tr></thead>
                        <tbody>{d.comparison.rows.map((r, i) => <tr key={i} className="border-b border-line">{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="py-4 pr-4 align-top font-semibold">{c}</th> : <td key={j} className="px-4 py-4 align-top leading-relaxed text-steel">{c}</td>)}</tr>)}</tbody>
                      </table>
                    </div>
                  )}
                  {!!d.sources?.length && <div className="border-t border-line pt-7"><h2 className="t-h3">Sources</h2><ul className="mt-3 space-y-1">{d.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line inline py-1 leading-loose text-electric-deep">{s.label}</a></li>)}</ul></div>}
                </div>
              </div>
            </article>
            <FaqBlock items={d.faq} />
            {more.length > 0 && <Section tone="navy" tight><h2 className="t-h2">À lire ensuite</h2><ul className="mt-8 grid gap-x-14 md:grid-cols-2">{more.map((a) => <li key={a.slug} className="border-t border-navy-3 py-6"><Link href={`/insights/${a.slug}`} className="t-h3 block hover:text-electric-soft">{a.title}</Link></li>)}</ul></Section>}
            <OfferLinks offers={offers} title="Pour aller plus loin avec nous" />
            <CtaBand title="Confronter cette analyse à votre situation ?" label="Échanger avec un expert" href={contactFor(offers[0]?.slug)} />
          </>
        );
      }}
    </ArticleGate>
  );
}
