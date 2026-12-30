import { useLocation } from 'wouter';
import { useSeo } from '@/lib/seo';
import { Ouvrage } from '../components/Ouvrage';
import { Cta, TextLink } from '../components/ui';

export default function NotFound() {
  const [path] = useLocation();
  useSeo('Page introuvable | Beaver Data Group', '', path, true);
  return (
    <section className="on-navy relative overflow-hidden bg-navy text-mist">
      <div aria-hidden className="plan absolute inset-0" />
      <div className="shell relative grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <p className="font-display text-7xl font-semibold tracking-tighter text-electric-soft">404</p>
          <h1 className="t-h1 mt-5 max-w-[14ch]" data-testid="text-page-title">Ce flux ne mène nulle part.</h1>
          <p className="t-lede mt-6 max-w-[46ch] text-frost">La page a été déplacée ou n'existe pas. Le reste de la structure tient bon.</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Cta href="/">Revenir à l'accueil</Cta>
            <TextLink href="/offres">Voir nos offres</TextLink>
          </div>
        </div>
        <Ouvrage className="hidden w-full lg:block" />
      </div>
    </section>
  );
}
