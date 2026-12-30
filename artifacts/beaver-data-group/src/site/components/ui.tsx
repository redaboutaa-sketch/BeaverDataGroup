import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'wouter';
import type { Faq as FaqItem } from '@workspace/content';
import { cn } from '@/lib/utils';
import { asset, labelOf, useItems, type Item } from '../lib/content';

/** Fades content in on scroll. Only elements still below the fold at mount are ever hidden. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal-wait');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add('reveal-in');
      el.classList.remove('reveal-wait');
      io.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove('reveal-wait');
    };
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

type Tone = 'white' | 'mist' | 'navy' | 'navy-2';
const TONES: Record<Tone, string> = {
  white: 'bg-background text-ink',
  mist: 'bg-mist text-ink',
  navy: 'on-navy bg-navy text-mist',
  'navy-2': 'on-navy bg-navy-2 text-mist',
};

export function Section({ tone = 'white', className, children, id, tight }: { tone?: Tone; className?: string; children: ReactNode; id?: string; tight?: boolean }) {
  return (
    <section id={id} className={cn(TONES[tone], tight ? 'py-14 md:py-20' : 'py-20 md:py-28 xl:py-36', className)}>
      <div className="shell">{children}</div>
    </section>
  );
}

const BUTTONS = {
  primary: 'bg-electric text-[#fdfeff] hover:bg-electric-deep',
  light: 'bg-mist text-navy hover:bg-[#dfe8f4]',
  outline: 'border border-steel/50 text-ink hover:border-ink hover:bg-ink hover:text-mist',
  'outline-light': 'border border-frost/50 text-mist hover:border-mist hover:bg-mist hover:text-navy',
};
export type ButtonVariant = keyof typeof BUTTONS;

export function buttonClass(variant: ButtonVariant = 'primary', className?: string) {
  return cn(
    'group/btn inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] px-6 py-3 text-center text-[0.97rem] font-semibold leading-tight transition-colors duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
    BUTTONS[variant], className,
  );
}

const Arrow = () => <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1" />;

export function Cta({ href, children, variant, className, testId }: { href: string; children: ReactNode; variant?: ButtonVariant; className?: string; testId?: string }) {
  const content = <>{children}<Arrow /></>;
  const id = testId ?? `link-cta-${href.replace(/\W+/g, '-')}`;
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)} data-testid={id}>{content}</a>;
  if (href.startsWith('#')) return <a href={href} className={buttonClass(variant, className)} data-testid={id}>{content}</a>;
  return <Link href={href} className={buttonClass(variant, className)} data-testid={id}>{content}</Link>;
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn('group/btn inline-flex items-center gap-2 py-1 font-semibold', className)} data-testid={`link-text-${href.replace(/\W+/g, '-')}`}>
      <span className="link-line">{children}</span><Arrow />
    </Link>
  );
}

export function Img({ src, alt = '', className, eager, sizes }: { src: string | undefined; alt?: string; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <div className={cn('overflow-hidden bg-navy-3', className)}>
      {src ? (
        <img src={asset(src)} alt={alt} width={1200} height={900} sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" className="size-full object-cover" />
      ) : (
        <div aria-hidden className="plan size-full" />
      )}
    </div>
  );
}

export type Crumb = [label: string, href?: string];

export function Breadcrumb({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Fil d'Ariane" className={cn('text-sm', dark ? 'text-frost' : 'text-steel')}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {([['Accueil', '/'], ...items] as Crumb[]).map(([label, href], i) => (
          <li key={label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="h-3 w-px rotate-[24deg] bg-current opacity-60" />}
            {href ? <Link href={href} className="py-1 underline-offset-4 hover:underline">{label}</Link> : <span aria-current="page" className={dark ? 'text-mist' : 'text-ink'}>{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Typographic page opening, with an optional visual on the right. */
export function PageHero({ crumbs, title, lede, children, visual, tone = 'navy' }: { crumbs: Crumb[]; title: ReactNode; lede?: ReactNode; children?: ReactNode; visual?: ReactNode; tone?: 'navy' | 'mist' }) {
  const dark = tone === 'navy';
  return (
    <section className={cn('relative overflow-hidden', dark ? 'on-navy bg-navy text-mist' : 'bg-mist text-ink')}>
      {dark && <div aria-hidden className="plan absolute inset-0" />}
      <div className="shell relative pb-16 pt-8 md:pb-24 md:pt-12">
        <Breadcrumb items={crumbs} dark={dark} />
        <div className={cn('mt-10 grid gap-12 md:mt-16', visual ? 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center' : '')}>
          <div>
            <h1 className="t-h1 max-w-[19ch]" data-testid="text-page-title">{title}</h1>
            {lede && <p className={cn('t-lede mt-7 max-w-[60ch]', dark ? 'text-frost' : 'text-steel')}>{lede}</p>}
            {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
          </div>
          {visual}
        </div>
      </div>
    </section>
  );
}

export function FaqBlock({ items, title = 'Questions fréquentes' }: { items: FaqItem[] | undefined; title?: string }) {
  if (!items?.length) return null;
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 className="t-h2">{title}</h2>
        <div className="border-t border-line">
          {items.map((f, i) => (
            <details key={f.q} className="faq border-b border-line" open={i === 0}>
              <summary className="flex items-start justify-between gap-6 py-6" data-testid={`button-faq-${i}`}>
                <h3 className="t-h3">{f.q}</h3>
                <Plus aria-hidden className="faq-mark mt-1 size-5 shrink-0 text-electric" />
              </summary>
              <p className="max-w-[68ch] pb-7 leading-relaxed text-steel">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function OfferLinks({ offers, title, tone = 'mist' }: { offers: Item[]; title: string; tone?: Tone }) {
  if (!offers.length) return null;
  const dark = tone === 'navy';
  return (
    <Section tone={tone} tight>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 className="t-h2">{title}</h2>
        <ul className={cn('border-t', dark ? 'border-navy-3' : 'border-line')}>
          {offers.map((o) => (
            <li key={o.slug} className={cn('border-b', dark ? 'border-navy-3' : 'border-line')}>
              <Link href={`/offres/${o.slug}`} className="group flex items-start justify-between gap-6 py-5" data-testid={`link-offer-${o.slug}`}>
                <span>
                  <span className={cn('t-h3 block transition-colors', dark ? 'group-hover:text-electric-soft' : 'group-hover:text-electric')}>{o.title}</span>
                  <span className={cn('mt-1 line-clamp-2 block max-w-[62ch] text-[0.97rem] leading-relaxed', dark ? 'text-frost' : 'text-steel')}>{o.summary}</span>
                </span>
                <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-electric transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function UseCaseLinks({ items, title }: { items: Item[]; title: string }) {
  if (!items.length) return null;
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="t-h2 max-w-[20ch]">{title}</h2>
        <TextLink href="/cas-usage" className="text-electric">Toute la bibliothèque</TextLink>
      </div>
      <p className="mt-4 max-w-[62ch] text-steel">Exemples de cas d'usage présentés à titre illustratif. Ils ne décrivent pas des missions réalisées pour un client nommé.</p>
      <ul className="mt-10 grid gap-x-12 border-t border-line md:grid-cols-2">
        {items.map((u) => (
          <li key={u.slug} className="border-b border-line">
            <Link href={`/cas-usage/${u.slug}`} className="group block h-full py-7" data-testid={`link-usecase-${u.slug}`}>
              {u.meta.solutionType && <span className="text-sm font-medium text-teal-deep">{u.meta.solutionType}</span>}
              <span className="t-h3 mt-1 block group-hover:text-electric">{u.title}</span>
              <span className="mt-2 line-clamp-2 block leading-relaxed text-steel">{u.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Page dédiée d'une technologie citée par son nom exact, si elle existe. */
export function useTechHref() {
  const { items } = useItems('technology');
  return (name: string) => { const t = items.find((i) => i.title === name); return t && `/technologies/${t.slug}`; };
}

export function TechList({ items, className }: { items: string[] | undefined; className?: string }) {
  const hrefOf = useTechHref();
  if (!items?.length) return null;
  return (
    <ul className={cn('flex flex-wrap gap-x-7 gap-y-3 font-display text-lg font-semibold tracking-tight md:text-xl', className)}>
      {items.map((t) => { const href = hrefOf(t); return <li key={t}>{href ? <Link href={href} className="link-line">{t}</Link> : t}</li>; })}
    </ul>
  );
}

export function CtaBand({ title, text, label = 'Parlons de votre projet', href = '/contact', secondary }: { title: string; text?: string; label?: string; href?: string; secondary?: ReactNode }) {
  return (
    <section className="on-navy relative overflow-hidden bg-electric text-[#fdfeff]">
      <svg aria-hidden viewBox="0 0 600 400" className="absolute -right-10 top-0 h-full opacity-25" fill="none" stroke="#fdfeff" strokeWidth="1.5">
        <path d="M0 400 200 0M100 400 300 0M200 400 400 0M300 400 500 0M400 400 600 0M0 0 200 400M200 0 400 400M400 0 600 400M0 200H600" />
      </svg>
      <div className="shell relative py-16 md:py-24">
        <h2 className="t-h2 max-w-[22ch]">{title}</h2>
        {text && <p className="mt-5 max-w-[56ch] text-lg leading-relaxed">{text}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Cta href={href} variant="light">{label}</Cta>
          {secondary}
        </div>
      </div>
    </section>
  );
}

export const contactFor = (slug?: string) => (slug ? `/contact?expertise=${slug}` : '/contact');

export function offerNames(offers: Item[], slugs: string[]) {
  return slugs.map((s) => ({ slug: s, label: offers.filter((o) => o.slug === s).map(labelOf)[0] })).filter((o) => o.label);
}

export function PageSkeleton() {
  return (
    <div role="status" aria-label="Chargement de la page">
      <div className="bg-navy"><div className="shell py-28"><div className="h-12 w-3/4 max-w-2xl animate-pulse rounded-[3px] bg-navy-3" /><div className="mt-5 h-12 w-1/2 max-w-xl animate-pulse rounded-[3px] bg-navy-3" /><div className="mt-10 h-5 w-2/3 max-w-lg animate-pulse rounded-[3px] bg-navy-2" /></div></div>
      <div className="shell grid gap-8 py-24 lg:grid-cols-[1fr_2fr]"><div className="h-9 animate-pulse rounded-[3px] bg-line" /><div className="space-y-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-5 animate-pulse rounded-[3px] bg-mist" />)}</div></div>
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <Section tone="mist">
      <h1 className="t-h2">Cette page n'a pas pu être chargée.</h1>
      <p className="t-lede mt-4 max-w-[52ch] text-steel">La connexion au serveur a échoué. Réessayez, votre navigation n'est pas perdue.</p>
      <button type="button" onClick={onRetry} className={buttonClass('primary', 'mt-8')} data-testid="button-retry">Réessayer</button>
    </Section>
  );
}
