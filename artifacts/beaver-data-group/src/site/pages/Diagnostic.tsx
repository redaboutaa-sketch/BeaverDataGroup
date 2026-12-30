import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'wouter';
import { z } from 'zod';

z.config({ jitless: true });
import { useGetDiagnosticQuestions, useRequestDiagnosticReport, useScoreDiagnostic, type DiagnosticResult } from '@workspace/api-client-react';
import { STATIC_SEO } from '@workspace/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/lib/seo';
import { asset, pick, useAllItems, useSite } from '../lib/content';
import { CheckField, Honeypot, TextField } from '../components/form';
import { Breadcrumb, Cta, OfferLinks, Section, buttonClass, contactFor } from '../components/ui';

const RadarView = lazy(() => import('../components/RadarView'));
const LEVELS: [string, number, number][] = [['Initial', 0, 20], ['En développement', 21, 40], ['Structuré', 41, 60], ['Avancé', 61, 80], ['Optimisé', 81, 100]];

const schema = z.object({
  firstName: z.string().trim().min(1, 'Indiquez votre prénom.').max(80), lastName: z.string().trim().min(1, 'Indiquez votre nom.').max(80),
  email: z.string().trim().max(200).email('Saisissez une adresse e-mail complète.'), company: z.string().trim().min(1, 'Indiquez votre entreprise.').max(160),
  jobTitle: z.string().trim().max(120), commercialConsent: z.boolean(), website: z.string(),
});
type Values = z.infer<typeof schema>;

function ReportForm({ id }: { id: string }) {
  const { mutate, isPending, isError, data } = useRequestDiagnosticReport();
  const site = useSite();
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { firstName: '', lastName: '', email: '', company: '', jobTitle: '', commercialConsent: false, website: '' } });
  const f = (n: keyof Values) => ({ ...register(n), error: errors[n]?.message });
  if (data) return (
    <div role="status" className="border-t-[4px] border-teal bg-background p-7 md:p-10">
      <h3 className="t-h2">Votre rapport est prêt.</h3>
      <p className="mt-3 text-steel">{data.emailSent ? 'Il vous a aussi été envoyé par e-mail.' : 'Téléchargez-le maintenant pour le conserver.'}</p>
      <a href={asset(data.reportUrl)} download className={buttonClass('primary', 'mt-7')} data-testid="link-download-report"><Download aria-hidden className="size-4" />Télécharger le PDF</a>
    </div>
  );
  return (
    <form noValidate onSubmit={handleSubmit((v) => mutate({ data: { diagnosticId: id, ...v } }))} className="relative bg-background p-5 sm:p-8 md:p-10" data-testid="form-report">
      <Honeypot {...register('website')} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Prénom" autoComplete="given-name" {...f('firstName')} /><TextField label="Nom" autoComplete="family-name" {...f('lastName')} />
        <TextField label="E-mail professionnel" type="email" autoComplete="email" {...f('email')} /><TextField label="Entreprise" autoComplete="organization" {...f('company')} />
        <TextField label="Fonction" optional wide autoComplete="organization-title" {...f('jobTitle')} />
      </div>
      <div className="mt-6 text-[0.97rem]"><CheckField {...f('commercialConsent')}>J'accepte de recevoir des informations commerciales de Beaver Data Group. <span className="text-steel">Facultatif, le rapport est fourni dans tous les cas.</span></CheckField></div>
      <p className="mt-5 text-sm leading-relaxed text-steel">Vos coordonnées et votre résultat sont enregistrés pour établir ce rapport et y donner suite{site?.retentionMonths ? `, pendant ${site.retentionMonths} mois au plus` : ''}. <Link href="/politique-confidentialite" className="text-electric-deep underline underline-offset-4">Politique de confidentialité</Link></p>
      {isError && <p role="alert" className="mt-5 font-medium text-[#b01a28]">Le rapport n'a pas pu être généré. Vos réponses sont conservées, réessayez.</p>}
      <button type="submit" disabled={isPending} className={buttonClass('primary', 'mt-7')} data-testid="button-request-report">{isPending ? 'Préparation du rapport' : 'Obtenir le rapport PDF'}</button>
    </form>
  );
}

function Result({ result, restart }: { result: DiagnosticResult; restart: () => void }) {
  const { items } = useAllItems();
  const site = useSite();
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { window.scrollTo({ top: 0 }); ref.current?.focus({ preventScroll: true }); }, []);
  const offers = pick(items, 'offer', result.recommendedOffers);
  return (
    <>
      <section className="on-navy bg-navy text-mist">
        <div className="shell grid gap-12 py-12 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h1 ref={ref} tabIndex={-1} className="font-display text-xl font-semibold text-electric-soft outline-none">Votre maturité Data & IA</h1>
            <p className="mt-3 flex items-end font-display font-semibold leading-[0.85] tracking-[-0.06em]" data-testid="text-diagnostic-score"><span className="text-[clamp(7rem,18vw,13rem)]">{Math.round(result.score)}</span><span className="mb-3 ml-3 text-3xl tracking-tight text-frost">/ 100</span></p>
            <ol className="mt-9 grid grid-cols-5 gap-1" aria-label="Échelle de maturité">
              {LEVELS.map(([name, lo, hi]) => { const on = result.score >= lo && result.score < hi + 1; return <li key={name} aria-current={on ? 'step' : undefined}><span className={cn('block h-2', result.score >= lo ? 'bg-electric' : 'bg-navy-3', on && 'bg-teal')} /><span className={cn('mt-2 hidden text-sm sm:block', on ? 'font-semibold text-mist' : 'text-frost')}>{name}</span></li>; })}
            </ol>
            <h2 className="t-h2 mt-8" data-testid="text-diagnostic-level">Niveau {result.level.toLowerCase()}</h2>
            <p className="t-lede mt-3 max-w-[54ch] text-frost">{result.levelDescription}</p>
          </div>
          <div>
            <div aria-hidden className="mx-auto h-[22rem] max-w-[34rem] sm:h-[29rem]"><Suspense fallback={<div className="size-full animate-pulse bg-navy-2" />}><RadarView data={result.dimensions} /></Suspense></div>
            <details className="mt-2 border-t border-navy-3"><summary className="py-3 font-semibold">Voir les scores par dimension</summary><dl className="grid gap-x-10 pb-3 sm:grid-cols-2">{result.dimensions.map((d) => <div key={d.dimension} className="flex justify-between gap-4 border-b border-navy-3 py-2"><dt className="text-frost">{d.dimension}</dt><dd className="font-semibold tabular-nums">{Math.round(d.score)}</dd></div>)}</dl></details>
          </div>
        </div>
      </section>
      <Section>
        <h2 className="t-h2">Vos priorités</h2>
        <ol className="mt-10 border-t border-line">
          {result.recommendations.map((r, i) => {
            const offer = pick(items, 'offer', [r.offerSlug])[0];
            return (
              <li key={`${r.dimension}-${r.title}`} className="grid gap-3 border-b border-line py-8 md:grid-cols-[3rem_1fr_1.5fr] md:gap-10">
                <span className="font-display text-2xl font-semibold text-electric">{i + 1}</span>
                <div><p className="text-sm text-steel">{r.dimension}</p><h3 className="t-h3 mt-1">{r.title}</h3></div>
                <div><p className="leading-relaxed text-steel">{r.text}</p>{offer && <Link href={`/offres/${offer.slug}`} className="link-line mt-3 inline-block font-semibold text-electric-deep">{offer.title}</Link>}</div>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 max-w-[78ch] text-sm leading-relaxed text-steel">Auto-évaluation indicative, fondée uniquement sur vos réponses. Elle ne remplace pas un audit. {result.method}</p>
        <button type="button" onClick={restart} className="link-line mt-5 font-semibold" data-testid="button-restart-diagnostic">Recommencer le diagnostic</button>
      </Section>
      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="t-h2">Conserver ce résultat, ou en discuter</h2>
            <p className="t-lede mt-5 text-steel">Le rapport PDF reprend vos scores et les recommandations. Il est facultatif.</p>
            <p className="mt-10 border-t border-ink/15 pt-6 leading-relaxed">Vous préférez un échange ? Un consultant peut relire ce résultat avec vous.</p>
            <Cta href={site?.bookingUrl || contactFor(offers[0]?.slug)} variant="outline" className="mt-5" testId="link-diagnostic-contact">{site?.bookingUrl ? 'Choisir un créneau' : 'Échanger avec un consultant'}</Cta>
          </div>
          <ReportForm id={result.id} />
        </div>
      </Section>
      <OfferLinks tone="white" offers={offers} title="Offres recommandées" />
    </>
  );
}

export default function DiagnosticPage() {
  useSeo(STATIC_SEO['/diagnostic-data-ia'].title, STATIC_SEO['/diagnostic-data-ia'].description, '/diagnostic-data-ia');
  const { data: questions = [], isLoading, isError, refetch } = useGetDiagnosticQuestions();
  const { mutate, isPending, isError: scoreFailed, data: result, reset } = useScoreDiagnostic();
  const [index, setIndex] = useState(-1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const legend = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (index >= 0) { legend.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); } }, [index]);

  if (result) return <Result result={result} restart={() => { reset(); setAnswers({}); setIndex(-1); }} />;
  const q = questions[index];
  const last = index === questions.length - 1;
  const next = () => {
    if (!last) return setIndex(index + 1);
    mutate({ data: { answers: questions.map((x) => ({ questionId: x.id, value: answers[x.id] })) } });
  };

  if (!q) return (
    <section className="on-navy relative overflow-hidden bg-navy text-mist">
      <div aria-hidden className="plan absolute inset-0" />
      <div className="shell relative pb-20 pt-8 md:pb-28 md:pt-12">
        <Breadcrumb dark items={[['Diagnostic Data & IA']]} />
        <div className="mt-10 grid gap-14 md:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <h1 className="t-h1 max-w-[17ch]" data-testid="text-page-title">Évaluez votre maturité Data & IA en 3 minutes</h1>
            <p className="t-lede mt-7 max-w-[54ch] text-frost">Douze questions, une par écran. Votre score, votre profil et vos priorités s'affichent aussitôt, sans laisser vos coordonnées.</p>
            {isError ? <div role="alert" className="mt-9"><p>Les questions n'ont pas pu être chargées.</p><button type="button" onClick={() => void refetch()} className={buttonClass('light', 'mt-4')}>Réessayer</button></div>
              : <button type="button" disabled={isLoading || !questions.length} onClick={() => setIndex(0)} className={buttonClass('primary', 'mt-9')} data-testid="button-start-diagnostic">{isLoading ? 'Chargement des questions' : 'Commencer le diagnostic'}<ArrowRight aria-hidden className="size-4" /></button>}
            <p className="mt-7 max-w-[56ch] text-sm leading-relaxed text-frost">Il s'agit d'une auto-évaluation indicative. Le calcul est identique pour tous et ne remplace pas un audit.</p>
          </div>
          <div><h2 className="t-h3">Ce que vous allez évaluer</h2><ul className="mt-5 grid grid-cols-2 gap-x-8 border-t border-navy-3">{(questions.length ? questions.map((x) => x.dimension) : ['Stratégie', 'Gouvernance', 'Architecture', 'Qualité des données', 'Business Intelligence', 'Intelligence artificielle', 'Sécurité', 'Compétences', 'Organisation', 'Industrialisation', 'Mesure de la valeur', 'Adoption']).map((d) => <li key={d} className="border-b border-navy-3 py-3 text-frost">{d}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );

  const value = answers[q.id];
  return (
    <section className="flex min-h-[calc(100dvh-4.5rem)] flex-col bg-mist">
      <h1 className="sr-only">Évaluez votre maturité Data & IA en 3 minutes</h1>
      <div role="progressbar" aria-label="Progression du diagnostic" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index + 1} aria-valuetext={`Question ${index + 1} sur ${questions.length}`} className="h-1.5 bg-line"><div className="h-full origin-left bg-electric transition-transform duration-500" style={{ transform: `scaleX(${(index + 1) / questions.length})` }} /></div>
      <form className="shell flex flex-1 flex-col py-10 md:py-16" onSubmit={(e) => { e.preventDefault(); if (value !== undefined) next(); }}>
        <div key={q.id} role="radiogroup" aria-labelledby="question" className="fade-swap grid flex-1 content-start gap-10 lg:grid-cols-2 lg:gap-20">
          <div><span className="flex justify-between text-steel lg:block"><span className="font-semibold text-electric-deep">{q.dimension}</span><span className="lg:mt-1 lg:block">Question {index + 1} sur {questions.length}</span></span><h2 id="question" ref={legend} tabIndex={-1} className="t-h2 mt-5 outline-none" data-testid="text-question">{q.text}</h2></div>
          <div className="space-y-2.5">
            {q.options.map((o) => (
              <label key={o.value} className={cn('flex min-h-16 cursor-pointer items-center gap-4 border-2 bg-background px-5 py-4 leading-snug transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electric', value === o.value ? 'border-electric' : 'border-transparent hover:border-frost')} data-testid={`option-${q.id}-${o.value}`}>
                <input type="radio" name={q.id} value={o.value} checked={value === o.value} disabled={isPending} onChange={() => setAnswers({ ...answers, [q.id]: o.value })} className="size-5 shrink-0 accent-electric" />{o.label}
              </label>
            ))}
          </div>
        </div>
        {scoreFailed && <p role="alert" className="mt-6 font-medium text-[#b01a28]">Le calcul n'a pas abouti. Vos réponses sont conservées, réessayez.</p>}
        <div className="sticky bottom-0 -mx-5 mt-8 flex justify-between gap-3 border-t border-ink/10 bg-mist px-5 py-4 lg:static lg:mx-0 lg:px-0">
          <button type="button" onClick={() => setIndex(index - 1)} disabled={isPending} className={buttonClass('outline', 'px-5')} data-testid="button-previous"><ArrowLeft aria-hidden className="size-4" />Précédent</button>
          <button type="submit" disabled={value === undefined || isPending} className={buttonClass('primary', 'flex-1 sm:flex-none sm:px-10')} data-testid="button-next">{isPending ? 'Calcul en cours' : last ? 'Voir mon résultat' : 'Suivant'}<ArrowRight aria-hidden className="size-4" /></button>
        </div>
      </form>
    </section>
  );
}
