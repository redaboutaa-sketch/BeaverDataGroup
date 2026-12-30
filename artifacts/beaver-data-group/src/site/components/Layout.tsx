import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { labelOf, useAllItems, useSite, type Item } from '../lib/content';
import { Cta, Img, TextLink } from './ui';
import { Logo } from './Logo';

interface Entry { label: string; href: string; text?: string; image?: string; number?: string }
interface Group { id: string; label: string; href: string; all?: string; intro?: string; entries: Entry[] }

export const COMPANY: Entry[] = [
  { label: 'À propos', href: '/a-propos', text: 'Notre positionnement et notre manière de travailler' },
  { label: 'Notre fondateur', href: '/notre-fondateur', text: "Reda Boutaa, plus de 25 ans d'expérience Data & IA" },
  { label: 'France & Maroc', href: '/france-maroc', text: 'Un modèle de collaboration intégré' },
  { label: 'Écosystème & partenaires', href: '/partenaires', text: 'Les éditeurs que nous mettons en œuvre' },
  { label: 'Carrières', href: '/carrieres', text: 'Rejoindre nos équipes de conseil et d’ingénierie' },
];

function useNav(): Group[] {
  const { items } = useAllItems();
  const of = (type: string, base: string): Entry[] => items.filter((i: Item) => i.type === type).sort((a, b) => a.position - b.position)
    .map((i) => ({ label: labelOf(i), href: `${base}/${i.slug}`, text: i.summary, image: i.meta.image, number: i.meta.number }));
  return [
    { id: 'offres', label: 'Offres', href: '/offres', all: 'Toutes nos offres', intro: "Neuf pôles d'expertise, du comité de direction à l'exploitation.", entries: of('offer', '/offres') },
    { id: 'technologies', label: 'Technologies', href: '/technologies', all: "Tout l'écosystème", intro: 'Les plateformes que nous concevons, intégrons et exploitons.', entries: of('technology', '/technologies') },
    { id: 'secteurs', label: 'Secteurs', href: '/secteurs', all: 'Tous les secteurs', intro: "Des enjeux métiers avant des choix d'outils.", entries: of('sector', '/secteurs') },
    { id: 'cas-usage', label: "Cas d'usage", href: '/cas-usage', entries: [] },
    { id: 'innovation', label: 'Innovation', href: '/innovation', all: "Le laboratoire d'innovation", intro: 'Agents IA, connaissances et décision, avec trois simulations à manipuler.', entries: of('innovation', '/innovation') },
    { id: 'cabinet', label: 'Le cabinet', href: '/a-propos', all: 'Découvrir le cabinet', intro: 'Conseil & ingénierie, en France et au Maroc.', entries: COMPANY },
    { id: 'insights', label: 'Insights', href: '/insights', entries: [] },
  ];
}

function MegaPanel({ group, close }: { group: Group; close: () => void }) {
  const [preview, setPreview] = useState<string | undefined>(group.entries[0]?.image);
  const visual = group.id === 'offres' || group.id === 'secteurs';
  return (
    <div id={`mega-${group.id}`} className="panel-in absolute inset-x-0 top-full border-t border-line bg-background text-ink shadow-[0_30px_50px_-20px_rgb(7_21_38/0.35)]">
      <div className={cn('shell grid gap-12 py-10', visual ? 'grid-cols-[14rem_1fr_17rem]' : 'grid-cols-[18rem_1fr]')}>
        <div>
          <p className="font-display text-xl font-semibold leading-snug tracking-tight">{group.intro}</p>
          <div className="mt-6" onClick={close}><TextLink href={group.href} className="text-electric">{group.all}</TextLink></div>
        </div>
        <ul className={cn('grid content-start gap-x-8', visual ? 'grid-cols-2 2xl:grid-cols-3' : group.entries.length > 6 ? 'grid-cols-3' : 'grid-cols-2')}>
          {group.entries.map((e) => (
            <li key={e.href}>
              <Link href={e.href} onClick={close} onMouseEnter={() => setPreview(e.image)} onFocus={() => setPreview(e.image)} className="group block border-t border-line py-3.5" data-testid={`link-mega-${e.href.replace(/\W+/g, '-')}`}>
                <span className="block font-semibold leading-snug group-hover:text-electric">{e.label}</span>
                {e.text && !visual && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-steel">{e.text}</span>}
              </Link>
            </li>
          ))}
        </ul>
        {visual && <Img src={preview} className="aspect-[4/3] self-start" />}
      </div>
    </div>
  );
}

function MobileMenu({ nav }: { nav: Group[] }) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const close = () => setOpen(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid size-12 place-items-center rounded-[3px] text-mist hover:bg-navy-3 xl:hidden" aria-label="Ouvrir le menu" data-testid="button-open-menu"><Menu className="size-6" /></Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content aria-describedby={undefined} className="on-navy fade-swap fixed inset-0 z-[60] flex flex-col bg-navy text-mist xl:hidden">
          <Dialog.Title className="sr-only">Menu principal</Dialog.Title>
          <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link href="/" onClick={close} aria-label="Beaver Data Group, accueil"><Logo white /></Link>
            <Dialog.Close className="grid size-12 place-items-center rounded-[3px] hover:bg-navy-3" aria-label="Fermer le menu" data-testid="button-close-menu"><X className="size-6" /></Dialog.Close>
          </div>
          <nav aria-label="Menu mobile" className="shell flex-1 overflow-y-auto overscroll-contain pb-8">
            {nav.map((g) => {
              const opened = section === g.id;
              return (
                <div key={g.id} className="border-b border-navy-3">
                  {g.entries.length === 0 ? (
                    <Link href={g.href} onClick={close} className="t-h3 flex min-h-16 items-center" data-testid={`link-mobile-${g.id}`}>{g.label}</Link>
                  ) : (
                    <>
                      <button type="button" aria-expanded={opened} aria-controls={`mobile-${g.id}`} onClick={() => setSection(opened ? null : g.id)} className="t-h3 flex min-h-16 w-full items-center justify-between text-left" data-testid={`button-mobile-${g.id}`}>
                        {g.label}<ChevronDown aria-hidden className={cn('size-5 transition-transform duration-300', opened && 'rotate-180')} />
                      </button>
                      <ul id={`mobile-${g.id}`} hidden={!opened} className="pb-5">
                        <li><Link href={g.href} onClick={close} className="flex min-h-11 items-center font-semibold text-electric-soft">{g.all}</Link></li>
                        {g.entries.filter((e) => e.href !== g.href).map((e) => <li key={e.href}><Link href={e.href} onClick={close} className="flex min-h-11 items-center text-frost hover:text-mist">{e.label}</Link></li>)}
                      </ul>
                    </>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="shell grid shrink-0 gap-3 border-t border-navy-3 py-5" onClick={close}>
            <Cta href="/contact" testId="link-mobile-contact">Parlons de votre projet</Cta>
            <Cta href="/diagnostic-data-ia" variant="outline-light" testId="link-mobile-diagnostic">Évaluer ma maturité Data & IA</Cta>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Header() {
  const nav = useNav();
  const [location] = useLocation();
  const [open, setOpen] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => setOpen(null), [location]);
  const openedY = useRef(0);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      const busy = ref.current?.contains(document.activeElement) && document.activeElement?.matches(':focus-visible');
      setHidden(y > last && y > 400 && !busy);
      // Un petit défilement (focus ou pointeur sur un lien du menu) ne doit pas refermer le menu.
      if (Math.abs(y - openedY.current) > 80) setOpen(null);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    openedY.current = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(null);
      ref.current?.querySelector<HTMLElement>(`[aria-controls="mega-${open}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);

  const hoveredAt = useRef(0);
  const hover = (id: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { hoveredAt.current = Date.now(); setOpen(id); }, wait);
  };
  /** Un clic qui suit de près l'ouverture au survol confirme l'ouverture au lieu de refermer le menu. */
  const toggle = (id: string) => {
    clearTimeout(timer.current);
    setOpen(open === id && Date.now() - hoveredAt.current > 600 ? null : id);
  };
  const active = (g: Group) => (g.id === 'cabinet' ? COMPANY.some((c) => c.href === location) : location === g.href || location.startsWith(`${g.href}/`));
  const current = nav.find((g) => g.id === open && g.entries.length > 0);

  return (
    <header
      ref={ref}
      onFocus={() => setHidden(false)}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') hover(null, 220); }}
      onPointerEnter={() => clearTimeout(timer.current)}
      className={cn('on-navy sticky top-0 z-50 border-b border-navy-3/70 bg-navy text-mist transition-transform duration-300', hidden && !open && '-translate-y-full')}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label="Beaver Data Group, accueil" className="shrink-0" data-testid="link-home"><Logo white /></Link>
        <nav aria-label="Menu principal" className="hidden h-full items-stretch xl:flex">
          {nav.map((g) => {
            const cls = cn('relative flex h-full items-center gap-1.5 px-3.5 text-[0.95rem] font-medium transition-colors hover:text-electric-soft', active(g) || open === g.id ? 'text-mist' : 'text-frost');
            const bar = <span aria-hidden className={cn('absolute inset-x-3.5 bottom-0 h-[3px] origin-left bg-electric transition-transform duration-300', active(g) || open === g.id ? 'scale-x-100' : 'scale-x-0')} />;
            return g.entries.length === 0 ? (
              <Link key={g.id} href={g.href} className={cls} aria-current={active(g) ? 'page' : undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') hover(null, 120); }} data-testid={`link-nav-${g.id}`}>{g.label}{bar}</Link>
            ) : (
              <button key={g.id} type="button" className={cls} aria-expanded={open === g.id} aria-controls={`mega-${g.id}`} onClick={() => toggle(g.id)} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && open !== g.id) hover(g.id, open ? 60 : 160); }} data-testid={`button-nav-${g.id}`}>
                {g.label}<ChevronDown aria-hidden className={cn('size-3.5 transition-transform duration-300', open === g.id && 'rotate-180')} />{bar}
              </button>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Cta href="/contact" className="hidden min-h-11 px-5 py-2 text-[0.93rem] sm:inline-flex" testId="link-header-contact">Parlons de votre projet</Cta>
          <MobileMenu nav={nav} />
        </div>
      </div>
      {current && <div className="hidden xl:block"><MegaPanel key={current.id} group={current} close={() => setOpen(null)} /></div>}
    </header>
  );
}

function FooterCol({ title, href, entries }: { title: string; href?: string; entries: Entry[] }) {
  if (!entries.length) return null;
  return (
    <div>
      <h2 className="font-display text-base font-semibold text-mist">{href ? <Link href={href} className="hover:text-electric-soft">{title}</Link> : title}</h2>
      <ul className="mt-4 space-y-1">
        {entries.map((e) => <li key={e.href}><Link href={e.href} className="inline-block py-1 text-[0.93rem] leading-snug text-frost transition-colors hover:text-mist">{e.label}</Link></li>)}
      </ul>
    </div>
  );
}

function Footer() {
  const nav = useNav();
  const site = useSite();
  const by = (id: string) => nav.find((g) => g.id === id)?.entries ?? [];
  return (
    <footer className="on-navy bg-navy text-frost">
      <div className="shell pb-10 pt-16 md:pt-24">
        <div className="grid gap-12 border-b border-navy-3 pb-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Logo white />
            <p className="mt-6 max-w-[54ch] leading-relaxed">Cabinet de conseil et d'ingénierie spécialisé dans la stratégie Data, l'intelligence artificielle, les plateformes de données modernes et l'industrie 4.0.</p>
          </div>
          <div className="lg:text-right">
            <p className="font-display text-2xl font-semibold tracking-tight text-mist md:text-3xl">Data. Intelligence. Impact.</p>
            <ul className="mt-5 space-y-1 text-[0.95rem]">
              {site?.contactEmail && <li><a href={`mailto:${site.contactEmail}`} className="link-line inline-block py-1 text-mist" data-testid="link-footer-email">{site.contactEmail}</a></li>}
              {site?.phone && <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="inline-block py-1 text-mist">{site.phone}</a></li>}
              {site?.address && <li>{site.address}</li>}
              {site?.linkedinUrl && <li><a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-1 text-mist" data-testid="link-footer-linkedin">LinkedIn <ArrowUpRight aria-hidden className="size-4" /></a></li>}
            </ul>
          </div>
        </div>
        <nav aria-label="Pied de page" className="grid grid-cols-1 gap-10 py-14 min-[430px]:grid-cols-2 lg:grid-cols-5">
          <FooterCol title="Offres" href="/offres" entries={by('offres')} />
          <FooterCol title="Technologies" href="/technologies" entries={by('technologies')} />
          <FooterCol title="Secteurs" href="/secteurs" entries={by('secteurs')} />
          <FooterCol title="Innovation" href="/innovation" entries={[...by('innovation'), { label: "Cas d'usage", href: '/cas-usage' }, { label: 'Insights', href: '/insights' }, { label: 'Diagnostic Data & IA', href: '/diagnostic-data-ia' }]} />
          <FooterCol title="Le cabinet" href="/a-propos" entries={[...COMPANY, { label: 'Contact', href: '/contact' }]} />
        </nav>
        <div className="flex flex-col gap-4 border-t border-navy-3 pt-7 text-sm md:flex-row md:items-center md:justify-between">
          <p>Beaver Data Group, fondé en 2024. France et Maroc.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {[['Mentions légales', '/mentions-legales'], ['Confidentialité', '/politique-confidentialite'], ['Gestion des cookies', '/gestion-cookies']].map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-1 hover:text-mist">{l}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <a href="#contenu" className="sr-only z-[70] bg-electric px-5 py-3 font-semibold text-[#fdfeff] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Aller au contenu</a>
      <Header />
      <main id="contenu" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
    </div>
  );
}
