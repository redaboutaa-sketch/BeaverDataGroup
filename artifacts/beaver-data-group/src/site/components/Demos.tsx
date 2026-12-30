import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Check, Play, RotateCcw, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonClass } from './ui';

// Three client-side simulations. Every record below is fictitious and every result is computed
// by the deterministic rules in this file: no AI service is called.

const eur = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u202f') + '\u00a0€';
const dec = (n: number, d = 1) => n.toFixed(d).replace('.', ',');

function useRun(total: number) {
  const [step, setStep] = useState(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  return {
    step,
    running: step >= 0 && step < total,
    done: step >= total,
    start: () => { clear(); setStep(0); for (let i = 1; i <= total; i++) timers.current.push(setTimeout(() => setStep(i), i * 650)); },
    reset: () => { clear(); setStep(-1); },
  };
}

function Shell({ title, text, controls, children }: { title: string; text: string; controls: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-background text-ink">
      <p className="flex flex-wrap items-center gap-x-3 bg-teal px-5 py-2.5 text-sm text-navy md:px-8"><strong>Simulation</strong><span>Données fictives, règles prédéfinies, aucun modèle d'IA appelé.</span></p>
      <div className="grid lg:grid-cols-[21rem_1fr]">
        <div className="border-b border-line bg-mist p-5 md:p-8 lg:border-b-0 lg:border-r">
          <h3 className="t-h3">{title}</h3><p className="mt-2 text-[0.97rem] leading-relaxed text-steel">{text}</p>
          <div className="mt-7 space-y-6">{controls}</div>
        </div>
        <div className="min-w-0 p-5 md:p-8">{children}</div>
      </div>
    </div>
  );
}

function Trace({ steps, step }: { steps: string[]; step: number }) {
  if (step < 0) return null;
  return (
    <ol aria-live="polite" className="space-y-2 text-[0.95rem]">
      {steps.slice(0, step + 1).map((s, i) => (
        <li key={s} className="fade-swap flex items-start gap-3">
          <span aria-hidden className={cn('mt-[0.45rem] size-2.5 shrink-0 rotate-45', i < step ? 'bg-teal-deep' : 'animate-pulse bg-electric')} />
          <span className={i < step ? '' : 'text-steel'}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

function Decision({ labels, value, onChange, name }: { labels: [string, string]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <div className="mt-6 border-t border-line pt-5">
      <p className="font-semibold">Votre décision</p>
      {value ? (
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1" role="status"><p className="leading-relaxed">« {value} » : décision enregistrée dans le journal de la simulation.</p><button type="button" onClick={() => onChange('')} className="link-line py-1 text-sm font-semibold text-electric-deep">Revenir en arrière</button></div>
      ) : (
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="button" onClick={() => onChange(labels[0])} className={buttonClass('primary', 'min-h-11 px-4 py-2')} data-testid={`button-${name}-accept`}><Check aria-hidden className="size-4" />{labels[0]}</button>
          <button type="button" onClick={() => onChange(labels[1])} className={buttonClass('outline', 'min-h-11 px-4 py-2')} data-testid={`button-${name}-reject`}><X aria-hidden className="size-4" />{labels[1]}</button>
        </div>
      )}
    </div>
  );
}

function RunButtons({ run, label, onReset, name }: { run: ReturnType<typeof useRun>; label: string; onReset: () => void; name: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" disabled={run.running} onClick={() => { onReset(); run.start(); }} className={buttonClass('primary', 'flex-1')} data-testid={`button-${name}-run`}><Play aria-hidden className="size-4" />{run.running ? 'Analyse en cours' : label}</button>
      {run.step >= 0 && <button type="button" onClick={() => { run.reset(); onReset(); }} className={buttonClass('outline', 'px-4')} aria-label="Réinitialiser la simulation"><RotateCcw aria-hidden className="size-4" /></button>}
    </div>
  );
}

const optionClass = (on: boolean) => cn('block w-full border-l-[3px] px-4 py-3 text-left text-[0.97rem] font-medium leading-snug transition-colors', on ? 'border-electric bg-background text-ink' : 'border-line text-steel hover:border-steel hover:text-ink');

// ---------------------------------------------------------------- 1. Anomalies
interface Signal { name: string; unit: string; base: number; amp: number; drift: number; from: number; digits: number; cause: string; evidence: string[]; action: string }
const SIGNALS: Signal[] = [
  { name: 'Vibration, palier moteur L2', unit: 'mm/s', base: 2.4, amp: 0.22, drift: 0.075, from: 62, digits: 2, cause: "Usure probable du roulement côté accouplement", evidence: ['Hausse progressive, sans saut brutal', 'Charge moteur stable sur la période', 'Dernier graissage antérieur au plan prévu'], action: "Préparer une inspection au prochain arrêt planifié" },
  { name: 'Température, zone 3 du four', unit: '°C', base: 1148, amp: 4.5, drift: 1.05, from: 70, digits: 0, cause: "Dérive possible du thermocouple ou d'un brûleur", evidence: ['Zones 2 et 4 inchangées', 'Débit de gaz constant', 'Écart croissant avec la consigne'], action: 'Comparer avec une mesure de référence avant tout réglage' },
  { name: 'Épaisseur, sortie laminoir', unit: 'mm', base: 1.502, amp: 0.004, drift: 0.00085, from: 58, digits: 3, cause: 'Usure des cylindres de travail', evidence: ['Dérive corrélée au tonnage laminé', 'Écart homogène sur la largeur', 'Même profil avant le dernier changement'], action: 'Avancer le contrôle des cylindres et renforcer le prélèvement' },
];
const N = 100;
const noise = (i: number, k: number) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s) - 0.5; };

function AnomalyDemo() {
  const [k, setK] = useState(0);
  const [sigma, setSigma] = useState(3);
  const [decision, setDecision] = useState('');
  const run = useRun(4);
  const s = SIGNALS[k];
  const data = useMemo(() => Array.from({ length: N }, (_, i) => s.base + noise(i, k + 1) * s.amp + (i > s.from ? (i - s.from) * s.drift : 0)), [k, s]);
  const ref = data.slice(0, 50);
  const mean = ref.reduce((a, b) => a + b, 0) / ref.length;
  const sd = Math.sqrt(ref.reduce((a, b) => a + (b - mean) ** 2, 0) / ref.length);
  const limit = mean + sigma * sd;
  const at = data.findIndex((_, i) => i >= 50 && i + 2 < N && data[i] > limit && data[i + 1] > limit && data[i + 2] > limit);
  const lo = Math.min(...data) - s.amp * 0.6;
  const hi = Math.max(...data, limit) + s.amp * 0.6;
  const x = (i: number) => Math.round((i / (N - 1)) * 6400) / 10;
  const y = (v: number) => Math.round((200 - ((v - lo) / (hi - lo)) * 190) * 10) / 10;
  const path = (from: number, to: number) => 'M' + data.slice(from, to).map((v, i) => `${x(from + i)} ${y(v)}`).join('L');
  const reset = () => setDecision('');
  return (
    <Shell title="Agent d'analyse des anomalies industrielles" text="Il surveille un signal, distingue une dérive persistante d'un simple pic, puis propose une cause à vérifier."
      controls={<>
        <div role="group" aria-label="Signal à analyser">{SIGNALS.map((x2, i) => <button key={x2.name} type="button" aria-pressed={i === k} onClick={() => { setK(i); run.reset(); reset(); }} className={optionClass(i === k)} data-testid={`button-signal-${i}`}>{x2.name}</button>)}</div>
        <label className="block text-[0.95rem] font-semibold">Seuil d'alerte : {dec(sigma)} écarts-types
          <input type="range" min={2} max={14} step={0.5} value={sigma} onChange={(e) => { setSigma(Number(e.target.value)); run.reset(); reset(); }} className="mt-3 h-6 w-full accent-electric" data-testid="input-threshold" />
          <span className="mt-1 block text-sm font-normal text-steel">Un seuil bas alerte plus tôt, avec davantage de fausses alertes.</span>
        </label>
        <RunButtons run={run} label="Lancer l'analyse" onReset={reset} name="anomaly" />
      </>}>
      <div className="flex items-baseline justify-between text-sm text-steel"><span>{s.name}</span><span>{s.unit}</span></div>
      <svg viewBox="0 -4 640 212" className="mt-3 w-full overflow-visible" role="img" aria-label={`Série simulée. Moyenne de référence ${dec(mean, s.digits)} ${s.unit}, limite ${dec(limit, s.digits)} ${s.unit}.`}>
        <line x1="0" x2="640" y1="204" y2="204" stroke="#d8e0e9" />
        <rect x="0" y="0" width={x(50)} height="204" fill="#f4f7fa" />
        <line x1="0" x2="640" y1={y(limit)} y2={y(limit)} stroke="#c5202e" strokeWidth="1.5" strokeDasharray="6 5" />
        <path d={path(0, N)} fill="none" stroke="#17334f" strokeWidth="2" strokeLinejoin="round" />
        {run.step >= 2 && at >= 0 && <><path d={path(at, N)} fill="none" stroke="#c5202e" strokeWidth="3" /><line x1={x(at)} x2={x(at)} y1="0" y2="204" stroke="#c5202e" /></>}
      </svg>
      <div className="mt-2 flex justify-between gap-4 text-sm text-steel"><span>Période de référence</span><span>Limite : {dec(limit, s.digits)} {s.unit}</span></div>
      <div className="mt-7 min-h-32">
        {run.step < 0 && <p className="leading-relaxed text-steel">Choisissez un signal, réglez le seuil, puis lancez l'analyse.</p>}
        <Trace step={run.step} steps={['Lecture de 100 mesures', `Référence calculée : ${dec(mean, s.digits)} ${s.unit}`, 'Recherche de trois dépassements consécutifs', "Rapprochement avec le contexte de l'équipement", 'Synthèse prête à être examinée']} />
      </div>
      {run.done && (at < 0 ? (
        <div className="mt-6 bg-mist p-5"><p className="font-semibold">Aucune dérive persistante à ce seuil.</p><p className="mt-1 text-steel">Abaissez le seuil pour voir à quel moment l'alerte apparaît.</p></div>
      ) : (
        <div className="fade-swap mt-6 border-t-2 border-ink pt-5">
          <h4 className="t-h3">{s.cause}</h4>
          <p className="mt-1 text-steel">Dérive repérée à la mesure {at + 1}, pour un départ simulé à la mesure {s.from + 1}.</p>
          <ul className="mt-4 space-y-1.5">{s.evidence.map((e) => <li key={e} className="tick">{e}</li>)}</ul>
          <p className="mt-4"><strong className="font-semibold">Proposition :</strong> {s.action.toLowerCase()}.</p>
          <Decision labels={['Transmettre à la maintenance', "Écarter l'alerte"]} value={decision} onChange={setDecision} name="anomaly" />
        </div>
      ))}
    </Shell>
  );
}

// ---------------------------------------------------------------- 2. Purchasing
interface Offer { name: string; price: number; days: number; quality: number; approved: boolean }
const REQUESTS: { label: string; qty: string; offers: Offer[] }[] = [
  { label: '120 roulements pour la ligne 2', qty: '120 pièces', offers: [{ name: 'Fournisseur A', price: 18240, days: 21, quality: 96, approved: true }, { name: 'Fournisseur B', price: 16910, days: 34, quality: 91, approved: true }, { name: 'Fournisseur C', price: 14380, days: 12, quality: 78, approved: false }] },
  { label: '8 variateurs de fréquence', qty: '8 unités', offers: [{ name: 'Fournisseur D', price: 41650, days: 28, quality: 94, approved: true }, { name: 'Fournisseur E', price: 38720, days: 45, quality: 89, approved: true }, { name: 'Fournisseur F', price: 44980, days: 9, quality: 97, approved: true }] },
  { label: "600 kits d'équipement de protection", qty: '600 kits', offers: [{ name: 'Fournisseur G', price: 9340, days: 7, quality: 88, approved: true }, { name: 'Fournisseur H', price: 7815, days: 18, quality: 84, approved: true }, { name: 'Fournisseur I', price: 11260, days: 5, quality: 95, approved: true }] },
];
const LIMIT = 25000;

function PurchasingDemo() {
  const [r, setR] = useState(0);
  const [w, setW] = useState({ prix: 5, delai: 3, qualite: 4 });
  const [decision, setDecision] = useState('');
  const run = useRun(4);
  const req = REQUESTS[r];
  const total = w.prix + w.delai + w.qualite;
  const minP = Math.min(...req.offers.map((o) => o.price));
  const minD = Math.min(...req.offers.map((o) => o.days));
  const ranked = req.offers.map((o) => ({ ...o, score: total ? ((minP / o.price) * w.prix + (minD / o.days) * w.delai + (o.quality / 100) * w.qualite) / total * 100 : 0 }))
    .sort((a, b) => Number(b.approved) - Number(a.approved) || b.score - a.score);
  const best = ranked[0];
  const reset = () => setDecision('');
  const change = () => { run.reset(); reset(); };
  return (
    <Shell title="Assistant intelligent pour les achats" text="Il compare des offres selon vos priorités, applique la politique d'achat, puis prépare une commande à valider."
      controls={<>
        <div role="group" aria-label="Demande d'achat">{REQUESTS.map((q, i) => <button key={q.label} type="button" aria-pressed={i === r} onClick={() => { setR(i); change(); }} className={optionClass(i === r)} data-testid={`button-request-${i}`}>{q.label}</button>)}</div>
        <div className="space-y-4">{([['prix', 'Prix'], ['delai', 'Délai'], ['qualite', 'Qualité']] as const).map(([key, label]) => (
          <label key={key} className="block text-[0.95rem] font-semibold"><span className="flex justify-between"><span>Poids : {label.toLowerCase()}</span><span>{w[key]}</span></span><input type="range" min={0} max={10} value={w[key]} onChange={(e) => { setW({ ...w, [key]: Number(e.target.value) }); change(); }} className="mt-1 h-6 w-full accent-electric" data-testid={`input-weight-${key}`} /></label>
        ))}</div>
        <RunButtons run={run} label="Comparer les offres" onReset={reset} name="purchasing" />
      </>}>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Offres comparées">
        <table className="w-full min-w-[34rem] text-left text-[0.95rem]">
          <caption className="mb-3 text-left text-sm text-steel">{req.label}, {req.qty}</caption>
          <thead><tr className="border-b-2 border-ink">{['Offre', 'Montant', 'Délai', 'Qualité', 'Homologué', 'Score'].map((h) => <th key={h} scope="col" className="py-2.5 pr-4 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{(run.done ? ranked : req.offers.map((o) => ({ ...o, score: -1 }))).map((o, i) => (
            <tr key={o.name} className={cn('border-b border-line', run.done && i === 0 && total > 0 && 'bg-electric/[0.07]', run.done && !o.approved && 'text-steel')}>
              <th scope="row" className="py-3.5 pr-4 font-semibold">{o.name}</th><td className="pr-4 tabular-nums">{eur(o.price)}</td><td className="pr-4 tabular-nums">{o.days} j</td><td className="pr-4 tabular-nums">{o.quality}/100</td><td className="pr-4">{o.approved ? 'Oui' : 'Non'}</td><td className="pr-2 font-semibold tabular-nums">{o.score < 0 ? '–' : o.approved ? dec(o.score) : 'Exclu'}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <div className="mt-7 min-h-32">
        {run.step < 0 && <p className="leading-relaxed text-steel">Ajustez les poids selon vos priorités, puis lancez la comparaison.</p>}
        <Trace step={run.step} steps={['Lecture de la demande et des trois offres', 'Normalisation des prix, délais et notes qualité', "Contrôle de l'homologation des fournisseurs", `Contrôle du seuil de délégation (${eur(LIMIT)})`, 'Proposition prête à être examinée']} />
      </div>
      {run.done && (total === 0 ? <div className="mt-6 bg-mist p-5"><p className="font-semibold">Aucun critère n'a de poids.</p><p className="mt-1 text-steel">Donnez au moins une priorité pour obtenir un classement.</p></div> : (
        <div className="fade-swap mt-6 border-t-2 border-ink pt-5">
          <h4 className="t-h3">{best.name} ressort en tête, avec {dec(best.score)} sur 100</h4>
          <ul className="mt-3 space-y-1.5">
            <li className="tick">{eur(best.price)}, livré en {best.days} jours, note qualité de {best.quality}/100</li>
            <li className="tick">{best.price > LIMIT ? `Montant supérieur à ${eur(LIMIT)} : la validation de la direction des achats est exigée` : `Montant inférieur à ${eur(LIMIT)} : la validation du responsable suffit`}</li>
            {ranked.some((o) => !o.approved) && <li className="tick">Offre écartée par règle : fournisseur non homologué, même si elle est moins chère</li>}
          </ul>
          <Decision labels={[best.price > LIMIT ? 'Soumettre à la direction' : 'Préparer la commande', 'Refuser la proposition']} value={decision} onChange={setDecision} name="purchasing" />
        </div>
      ))}
    </Shell>
  );
}

// ---------------------------------------------------------------- 3. Data quality
type Row = { code: string; label: string; unit: string; weight: string; supplier: string };
type Field = keyof Row;
const ROWS: Row[] = [
  { code: 'MAT-10234', label: 'Tôle inox 304 2 mm', unit: 'KG', weight: '1250', supplier: 'F-118' },
  { code: 'MAT-10235', label: 'Vis M8x40', unit: 'PCE', weight: '0,02', supplier: 'F-204' },
  { code: '10236', label: 'Joint torique 45 mm', unit: 'PCE', weight: '0,01', supplier: 'F-204' },
  { code: 'MAT-10237', label: 'Huile hydraulique 46', unit: 'Litres', weight: '180', supplier: 'F-077' },
  { code: 'MAT-10238', label: 'Tôle inox 304 2 mm', unit: 'KG', weight: '1250', supplier: 'F-118' },
  { code: 'MAT-10239', label: 'Bobine acier laminé', unit: 'KG', weight: '-8400', supplier: 'F-118' },
  { code: 'MAT-10240', label: 'Capteur inductif', unit: 'PCE', weight: '0,15', supplier: '' },
];
const FIELDS: [Field, string][] = [['code', 'Code'], ['label', 'Désignation'], ['unit', 'Unité'], ['weight', 'Poids (kg)'], ['supplier', 'Fournisseur']];
interface Issue { row: number; field: Field; message: string; fix: string | null }
const RULES: { id: string; label: string; check: (rows: Row[]) => Issue[] }[] = [
  { id: 'format', label: 'Format du code article', check: (rows) => rows.flatMap((x, row) => /^MAT-\d{5}$/.test(x.code) ? [] : [{ row, field: 'code' as const, message: 'Préfixe absent', fix: `MAT-${x.code}` }]) },
  { id: 'units', label: 'Unités du référentiel', check: (rows) => rows.flatMap((x, row) => ['KG', 'PCE', 'L', 'M'].includes(x.unit) ? [] : [{ row, field: 'unit' as const, message: 'Unité hors référentiel', fix: x.unit === 'Litres' ? 'L' : null }]) },
  { id: 'range', label: 'Poids strictement positif', check: (rows) => rows.flatMap((x, row) => Number(x.weight.replace(',', '.')) > 0 ? [] : [{ row, field: 'weight' as const, message: 'Poids négatif', fix: x.weight.replace('-', '') }]) },
  { id: 'complete', label: 'Fournisseur renseigné', check: (rows) => rows.flatMap((x, row) => x.supplier ? [] : [{ row, field: 'supplier' as const, message: 'Valeur manquante, à compléter par un acheteur', fix: null }]) },
  { id: 'duplicate', label: 'Absence de doublon', check: (rows) => rows.flatMap((x, row) => rows.findIndex((o) => o.label === x.label && o.supplier === x.supplier) < row ? [{ row, field: 'label' as const, message: `Même article que ${rows.find((o) => o.label === x.label)?.code}, à arbitrer`, fix: null }] : []) },
];

function QualityDemo() {
  const [on, setOn] = useState<string[]>(RULES.map((x) => x.id));
  const [rows, setRows] = useState(ROWS);
  const [kept, setKept] = useState<string[]>([]);
  const run = useRun(3);
  const active = RULES.filter((x) => on.includes(x.id));
  const issues = active.flatMap((x) => x.check(rows).map((i) => ({ ...i, rule: x.id, key: `${x.id}-${i.row}` })));
  const total = active.length * rows.length;
  const score = total ? ((total - issues.length) / total) * 100 : 100;
  const initial = total ? ((total - active.reduce((a, x) => a + x.check(ROWS).length, 0)) / total) * 100 : 100;
  const reset = () => { setRows(ROWS); setKept([]); };
  const show = run.done;
  return (
    <Shell title="Agent de contrôle de la qualité des données" text="Il vérifie un extrait de base articles, explique chaque écart et ne corrige rien sans votre accord."
      controls={<>
        <fieldset><legend className="mb-2 text-[0.95rem] font-semibold">Règles actives</legend>{RULES.map((x) => (
          <label key={x.id} className="flex min-h-11 items-center gap-3 border-b border-line text-[0.97rem]"><input type="checkbox" checked={on.includes(x.id)} onChange={(e) => { setOn(e.target.checked ? [...on, x.id] : on.filter((i) => i !== x.id)); run.reset(); reset(); }} className="size-5 accent-electric" data-testid={`checkbox-rule-${x.id}`} />{x.label}</label>
        ))}</fieldset>
        <RunButtons run={run} label="Contrôler les données" onReset={reset} name="quality" />
      </>}>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Extrait de la base articles">
        <table className="w-full min-w-[36rem] text-left text-[0.93rem]">
          <thead><tr className="border-b-2 border-ink">{FIELDS.map(([f, l]) => <th key={f} scope="col" className="px-2 py-2.5 font-semibold">{l}</th>)}</tr></thead>
          <tbody>{rows.map((x, i) => <tr key={i} className="border-b border-line">{FIELDS.map(([f]) => {
            const bad = show && issues.some((q) => q.row === i && q.field === f);
            const fixed = show && x[f] !== ROWS[i][f];
            return <td key={f} className={cn('px-2 py-2.5 tabular-nums', bad && 'bg-[#fbe6e8] font-semibold text-[#9b1522]', fixed && 'bg-[#d9f5f1] font-semibold text-teal-deep')}>{x[f] || <span>vide</span>}{bad && <span className="sr-only"> (écart)</span>}{fixed && <span className="sr-only"> (corrigé)</span>}</td>;
          })}</tr>)}</tbody>
        </table>
      </div>
      <div className="mt-7">
        {run.step < 0 && <p className="leading-relaxed text-steel">Activez les règles qui vous intéressent, puis lancez le contrôle.</p>}
        {!show && <Trace step={run.step} steps={[`Lecture de ${rows.length} articles`, `Application de ${active.length} règles`, 'Recherche de corrections possibles', '']} />}
      </div>
      {show && (
        <div className="fade-swap" aria-live="polite">
          <div className="flex flex-wrap items-end gap-x-8 gap-y-2 border-t-2 border-ink pt-5">
            <p><span className="font-display text-5xl font-semibold tracking-[-0.04em]">{dec(score)}</span><span className="ml-1 text-steel">% de contrôles conformes</span></p>
            {score > initial && <p className="pb-1 font-semibold text-teal-deep">{dec(initial)} % avant corrections</p>}
          </div>
          {issues.length === 0 ? <p className="mt-5">Aucun écart avec les règles actives.</p> : (
            <ul className="mt-5">{issues.map((q) => (
              <li key={q.key} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-3.5">
                <p><strong className="font-semibold">{rows[q.row].code}</strong> : {q.message.charAt(0).toLowerCase() + q.message.slice(1)}{q.fix && <span className="text-steel">. Proposition : {q.fix}</span>}</p>
                {kept.includes(q.key) ? <span className="text-sm text-steel">Transmis au responsable de la donnée</span> : (
                  <span className="flex gap-4">
                    {q.fix && <button type="button" onClick={() => setRows(rows.map((x, i) => i === q.row ? { ...x, [q.field]: q.fix as string } : x))} className="min-h-10 font-semibold text-electric-deep hover:underline" data-testid={`button-fix-${q.key}`}>Corriger</button>}
                    <button type="button" onClick={() => setKept([...kept, q.key])} className="min-h-10 font-semibold hover:underline" data-testid={`button-assign-${q.key}`}>Transmettre</button>
                  </span>
                )}
              </li>
            ))}</ul>
          )}
        </div>
      )}
    </Shell>
  );
}

const DEMOS = [
  { label: 'Anomalies industrielles', el: <AnomalyDemo /> },
  { label: 'Achats', el: <PurchasingDemo /> },
  { label: 'Qualité des données', el: <QualityDemo /> },
];

export function Demos() {
  const [i, setI] = useState(0);
  return (
    <div>
      <div role="group" aria-label="Choisir un démonstrateur" className="mb-6 grid gap-2 sm:flex sm:flex-wrap">
        {DEMOS.map((d, j) => <button key={d.label} type="button" aria-pressed={i === j} onClick={() => setI(j)} data-testid={`button-demo-${j}`} className={cn('min-h-12 rounded-[3px] border px-5 text-left font-semibold transition-colors', i === j ? 'border-teal bg-teal text-navy' : 'border-frost/40 text-frost hover:border-mist hover:text-mist')}>{d.label}</button>)}
      </div>
      <div key={i} className="fade-swap">{DEMOS[i].el}</div>
    </div>
  );
}
