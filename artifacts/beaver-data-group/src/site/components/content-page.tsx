import type { ReactNode } from 'react';
import { pathFor, type ContentType, type ExtraSection } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { useDetail, type Detail } from '../lib/content';
import NotFound from '../pages/NotFound';
import { ErrorState, PageSkeleton, Reveal, Section } from './ui';

function Loaded<D>({ type, item, children }: { type: ContentType; item: Detail<D>; children: (item: Detail<D>) => ReactNode }) {
  useSeo(item.seoTitle || `${item.title} | Beaver Data Group`, item.seoDescription || item.summary, pathFor(type, item.slug) ?? '/');
  return <>{children(item)}</>;
}

/** Loads a content item and handles its loading, missing and error states. */
export function ContentGate<D>({ type, slug, children }: { type: ContentType; slug: string; children: (item: Detail<D>) => ReactNode }) {
  const q = useDetail<D>(type, slug);
  if (q.item) return <Loaded type={type} item={q.item}>{children}</Loaded>;
  if (q.isMissing) return <NotFound />;
  if (q.isError) return <ErrorState onRetry={() => void q.refetch()} />;
  return <PageSkeleton />;
}

/** Editorial sections managed from the back-office. The layout follows the shape of the content. */
export function EditorialSections({ sections, start = 0 }: { sections: ExtraSection[] | undefined; start?: number }) {
  if (!sections?.length) return null;
  return (
    <>
      {sections.map((s, i) => {
        const odd = (i + start) % 2 === 1;
        const many = (s.items?.length ?? 0) > 2;
        const body = (
          <>
            {s.paragraphs?.map((p) => <p key={p} className="max-w-[68ch] text-[1.07rem] leading-[1.75] text-steel [&+p]:mt-5">{p}</p>)}
            {s.bullets && s.bullets.length > 0 && (
              <ul className={cn('grid gap-x-12 gap-y-3', s.paragraphs?.length && 'mt-8', s.bullets.length > 5 && 'sm:grid-cols-2')}>
                {s.bullets.map((b) => <li key={b} className="tick leading-relaxed">{b}</li>)}
              </ul>
            )}
          </>
        );
        const items = s.items && s.items.length > 0 && (
          <dl className={cn('border-t border-ink/15', many && odd && 'grid gap-x-14 md:grid-cols-2', (s.paragraphs?.length || s.bullets?.length) && 'mt-10')}>
            {s.items.map((it) => (
              <div key={it.title} className="border-b border-ink/15 py-6"><dt className="t-h3">{it.title}</dt><dd className="mt-2 max-w-[66ch] leading-relaxed text-steel">{it.text}</dd></div>
            ))}
          </dl>
        );
        return (
          <Section key={s.title} tone={odd ? 'mist' : 'white'} tight={sections.length > 4}>
            <Reveal className={cn(odd && many ? '' : 'grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20')}>
              <div className={cn(odd && many ? 'mb-10 max-w-3xl' : 'lg:sticky lg:top-28 lg:self-start')}>
                <h2 className="t-h2">{s.title}</h2>
                {s.intro && <p className="t-lede mt-5 text-steel">{s.intro}</p>}
              </div>
              <div>{body}{items}</div>
            </Reveal>
          </Section>
        );
      })}
    </>
  );
}
