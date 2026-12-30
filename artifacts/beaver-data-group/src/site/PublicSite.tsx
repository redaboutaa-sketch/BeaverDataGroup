import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Switch, useLocation } from 'wouter';
import { Layout } from './components/Layout';
import { captureUtm, rememberSource } from './lib/tracking';
import { AboutPage, CareersPage, FounderPage, FranceMarocPage, LegalPage, PartnersPage } from './pages/Company';
import Home from './pages/Home';
import { ArticlePage, InsightsPage } from './pages/Insights';
import NotFound from './pages/NotFound';
import { OfferPage, OffersPage } from './pages/Offers';
import { SectorPage, SectorsPage, TechnologiesPage, TechnologyPage } from './pages/TechSectors';
import { UseCasePage, UseCasesPage } from './pages/UseCases';

// Heavier pages (forms, simulators) are split out; the server still renders them fully.
const ContactPage = lazy(() => import('./pages/Contact'));
const DiagnosticPage = lazy(() => import('./pages/Diagnostic'));
const InnovationPage = lazy(() => import('./pages/Innovation').then((m) => ({ default: m.InnovationPage })));
const InnovationDetailPage = lazy(() => import('./pages/Innovation').then((m) => ({ default: m.InnovationDetailPage })));

function useNavigationEffects() {
  const [location] = useLocation();
  const first = useRef(true);
  useEffect(captureUtm, []);
  useEffect(() => {
    rememberSource(location);
    if (first.current) {
      first.current = false;
      return;
    }
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0 });
    document.getElementById('contenu')?.focus({ preventScroll: true });
  }, [location]);
}

export default function PublicSite() {
  useNavigationEffects();
  return (
    <Layout>
      <Suspense fallback={<div className="min-h-screen" />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/offres" component={OffersPage} />
        <Route path="/offres/:slug" component={OfferPage} />
        <Route path="/technologies" component={TechnologiesPage} />
        <Route path="/technologies/:slug" component={TechnologyPage} />
        <Route path="/secteurs" component={SectorsPage} />
        <Route path="/secteurs/:slug" component={SectorPage} />
        <Route path="/cas-usage" component={UseCasesPage} />
        <Route path="/cas-usage/:slug" component={UseCasePage} />
        <Route path="/innovation" component={InnovationPage} />
        <Route path="/innovation/:slug" component={InnovationDetailPage} />
        <Route path="/a-propos" component={AboutPage} />
        <Route path="/notre-fondateur" component={FounderPage} />
        <Route path="/france-maroc" component={FranceMarocPage} />
        <Route path="/partenaires" component={PartnersPage} />
        <Route path="/carrieres" component={CareersPage} />
        <Route path="/insights" component={InsightsPage} />
        <Route path="/insights/:slug" component={ArticlePage} />
        <Route path="/diagnostic-data-ia" component={DiagnosticPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/mentions-legales"><LegalPage slug="mentions-legales" /></Route>
        <Route path="/politique-confidentialite"><LegalPage slug="politique-confidentialite" /></Route>
        <Route path="/gestion-cookies"><LegalPage slug="gestion-cookies" /></Route>
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </Layout>
  );
}
