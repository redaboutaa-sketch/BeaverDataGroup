import { useEffect, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'wouter';
import { z } from 'zod';

z.config({ jitless: true });
import { useCreateLead, type LeadReceipt } from '@workspace/api-client-react';
import { STATIC_SEO, USE_CASE_SECTORS } from '@workspace/content';
import { useSeo } from '@/lib/seo';
import { labelOf, useItems, useSite } from '../lib/content';
import { readContext } from '../lib/tracking';
import { AreaField, CheckField, Honeypot, SelectField, TextField } from '../components/form';
import { Breadcrumb, Cta, TextLink, buttonClass } from '../components/ui';

const BUDGETS = ['Moins de 10 000 €', '10 000 à 25 000 €', '25 000 à 50 000 €', '50 000 à 100 000 €', '100 000 à 250 000 €', 'Plus de 250 000 €', 'À définir'];
const SIZES = ['1 à 49 salariés', '50 à 249 salariés', '250 à 999 salariés', '1 000 à 4 999 salariés', '5 000 salariés et plus'];
const COUNTRIES = ['France', 'Belgique', 'Luxembourg', 'Suisse', 'Maroc', 'Autre'];
const TIMELINES = ['Dès que possible', 'Dans les 3 mois', 'Dans 3 à 6 mois', 'Au-delà de 6 mois', 'À définir'];
const SUBJECTS = ['Projet de conseil', "Projet d'ingénierie", 'Audit Data & IA', 'Équipe dédiée ou assistance technique', 'Formation', 'Partenariat', 'Candidature', 'Autre demande'];

const required = (label: string, max: number) => z.string().trim().min(1, `${label} : ce champ est nécessaire.`).max(max, `${max} caractères maximum.`);
const optional = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`);
const schema = z.object({
  firstName: required('Prénom', 80), lastName: required('Nom', 80),
  email: z.string().trim().max(200).email('Saisissez une adresse complète, par exemple prenom.nom@entreprise.fr.'),
  company: required('Entreprise', 160), phone: optional(40), jobTitle: optional(120), sector: optional(80), companySize: optional(60), country: optional(80),
  subject: optional(160), expertise: optional(120), budget: optional(60), timeline: optional(80),
  message: z.string().trim().min(20, 'Décrivez votre projet en une ou deux phrases (20 caractères minimum).').max(5000, '5 000 caractères maximum.'),
  privacyAcknowledged: z.boolean().refine((v) => v, "Confirmez avoir pris connaissance de l'information sur vos données."),
  commercialConsent: z.boolean(), website: z.string(),
});
type Values = z.infer<typeof schema>;
const DEFAULTS: Values = { firstName: '', lastName: '', email: '', company: '', phone: '', jobTitle: '', sector: '', companySize: '', country: '', subject: '', expertise: '', budget: '', timeline: '', message: '', privacyAcknowledged: false, commercialConsent: false, website: '' };

function Sent({ receipt, onAgain }: { receipt: LeadReceipt & { firstName: string }; onAgain: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const site = useSite();
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="border-t-[4px] border-teal bg-background p-7 md:p-12" role="status">
      <h2 ref={ref} tabIndex={-1} className="t-h2 outline-none" data-testid="text-contact-success">{receipt.duplicate ? 'Nous avons déjà votre demande.' : `Merci ${receipt.firstName}, votre demande est bien arrivée.`}</h2>
      <p className="t-lede mt-5 text-steel">{receipt.duplicate ? "Une demande identique vient d'être enregistrée. Il est inutile de la renvoyer." : "Elle est enregistrée et sera lue par une personne de l'équipe."}{!receipt.duplicate && receipt.emailSent && ' Un accusé de réception vous a été envoyé par e-mail.'}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {site?.bookingUrl && <Cta href={site.bookingUrl}>Choisir un créneau</Cta>}
        <Cta href="/cas-usage" variant={site?.bookingUrl ? 'outline' : 'primary'}>Parcourir les cas d'usage</Cta>
        <button type="button" onClick={onAgain} className={buttonClass('outline')} data-testid="button-new-request">Envoyer une autre demande</button>
      </div>
    </div>
  );
}

export default function ContactPage() {
  useSeo(STATIC_SEO['/contact'].title, STATIC_SEO['/contact'].description, '/contact');
  const site = useSite();
  const { items: offers } = useItems('offer');
  const [receipt, setReceipt] = useState<(LeadReceipt & { firstName: string }) | null>(null);
  const startedAt = useRef<number | undefined>(undefined);
  const { mutate, isPending, error } = useCreateLead();
  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: DEFAULTS });

  useEffect(() => {
    startedAt.current = Date.now();
    const q = new URLSearchParams(window.location.search);
    const expertise = q.get('expertise');
    const subject = q.get('objet');
    if (expertise) setValue('expertise', expertise.slice(0, 120));
    if (subject && SUBJECTS.includes(subject)) setValue('subject', subject);
  }, [setValue]);

  const submit = handleSubmit((values) => {
    mutate({ data: { ...values, ...readContext(), formStartedAt: startedAt.current } }, {
      onSuccess: (r) => { setReceipt({ ...r, firstName: values.firstName }); window.scrollTo({ top: 0 }); },
    });
  });
  const status = (error as { status?: number } | null)?.status;
  const f = (name: keyof Values) => ({ ...register(name), error: errors[name]?.message });

  return (
    <div className="bg-mist">
      <div className="shell grid gap-12 pb-20 pt-8 md:pb-28 md:pt-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Breadcrumb items={[['Contact']]} />
          <h1 className="t-h1 mt-10 md:mt-14" data-testid="text-page-title">Parlons de votre projet.</h1>
          <p className="t-lede mt-6 max-w-[44ch] text-steel">Décrivez votre contexte. Nous revenons vers vous avec des questions précises, pas avec une présentation commerciale.</p>
          {site?.bookingUrl && <Cta href={site.bookingUrl} variant="outline" className="mt-8" testId="link-booking">Réserver un créneau directement</Cta>}
          {(site?.contactEmail || site?.phone || site?.address) && (
            <ul className="mt-9 space-y-2 border-t border-ink/15 pt-6">
              {site.contactEmail && <li><a href={`mailto:${site.contactEmail}`} className="link-line font-semibold" data-testid="link-contact-email">{site.contactEmail}</a></li>}
              {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="font-semibold">{site.phone}</a></li>}
              {site.address && <li className="text-steel">{site.address}</li>}
            </ul>
          )}
          <div className="mt-9 border-t border-ink/15 pt-6"><p className="max-w-[44ch] text-steel">Pas encore de projet défini ? Le diagnostic vous donne un premier repère en trois minutes.</p><TextLink href="/diagnostic-data-ia" className="mt-2 text-electric">Évaluer ma maturité Data & IA</TextLink></div>
        </div>

        {receipt ? <Sent receipt={receipt} onAgain={() => { reset(DEFAULTS); setReceipt(null); startedAt.current = Date.now(); }} /> : (
          <form onSubmit={submit} noValidate className="relative bg-background p-5 sm:p-8 md:p-12" data-testid="form-contact">
            <Honeypot {...register('website')} />
            <fieldset><legend className="t-h3 mb-6">Vous</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label="Prénom" autoComplete="given-name" {...f('firstName')} />
                <TextField label="Nom" autoComplete="family-name" {...f('lastName')} />
                <TextField label="Adresse e-mail professionnelle" type="email" autoComplete="email" inputMode="email" wide {...f('email')} />
                <TextField label="Téléphone" optional type="tel" autoComplete="tel" {...f('phone')} />
                <TextField label="Fonction" optional autoComplete="organization-title" {...f('jobTitle')} />
              </div>
            </fieldset>
            <fieldset className="mt-12 border-t border-line pt-8"><legend className="t-h3 float-left mb-6 w-full">Votre entreprise</legend>
              <div className="clear-both grid gap-5 sm:grid-cols-2">
                <TextField label="Entreprise" autoComplete="organization" wide {...f('company')} />
                <SelectField label="Secteur" options={[...USE_CASE_SECTORS, 'Autre']} {...f('sector')} />
                <SelectField label="Taille de l'entreprise" options={SIZES} {...f('companySize')} />
                <SelectField label="Pays" options={COUNTRIES} {...f('country')} />
              </div>
            </fieldset>
            <fieldset className="mt-12 border-t border-line pt-8"><legend className="t-h3 float-left mb-6 w-full">Votre projet</legend>
              <div className="clear-both grid gap-5 sm:grid-cols-2">
                <SelectField label="Objet de la demande" options={SUBJECTS} {...f('subject')} />
                <SelectField label="Expertise recherchée" options={offers.map((o) => ({ value: o.slug, label: labelOf(o) }))} {...f('expertise')} />
                <SelectField label="Budget estimatif" options={BUDGETS} {...f('budget')} />
                <SelectField label="Échéance envisagée" options={TIMELINES} {...f('timeline')} />
                <AreaField label="Description du projet" wide hint="Contexte, systèmes en place, contraintes, résultat attendu. Évitez les informations confidentielles." {...f('message')} />
              </div>
            </fieldset>
            <div className="mt-10 space-y-5 border-t border-line pt-8 text-[0.97rem]">
              <CheckField {...f('privacyAcknowledged')} aria-required>J'ai pris connaissance que ces informations sont utilisées par Beaver Data Group pour traiter ma demande{site?.retentionMonths ? ` et conservées ${site.retentionMonths} mois au plus` : ''}. <Link href="/politique-confidentialite" className="font-semibold text-electric-deep underline underline-offset-4">Politique de confidentialité</Link></CheckField>
              <CheckField {...f('commercialConsent')}>J'accepte de recevoir des informations commerciales de Beaver Data Group. <span className="text-steel">Facultatif, sans effet sur le traitement de ma demande.</span></CheckField>
            </div>
            {error && <div role="alert" className="mt-8 border-l-[3px] border-[#c5202e] bg-[#fbe6e8] p-4 text-[#7d101b]" data-testid="status-contact-error"><p className="font-semibold">{status === 429 ? 'Trop de demandes ont été envoyées. Patientez quelques minutes.' : status === 400 || status === 422 ? "Certaines informations n'ont pas été acceptées. Vérifiez vos réponses." : "Votre demande n'est pas partie. Votre saisie est conservée : réessayez."}</p></div>}
            <button type="submit" disabled={isPending} className={buttonClass('primary', 'mt-9 w-full sm:w-auto sm:px-10')} data-testid="button-submit-contact">{isPending ? 'Envoi en cours' : 'Envoyer ma demande'}</button>
          </form>
        )}
      </div>
    </div>
  );
}
