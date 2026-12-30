import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, Route, Switch, useLocation, useParams } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import {
  getGetAdminContentQueryKey, getGetAdminSettingsQueryKey, getGetLeadQueryKey,
  getListAdminContentQueryKey, getListAdminUsersQueryKey, getListLeadsQueryKey, useAddAdminUser, useAddLeadNote, useCreateContent, useDeleteContent, useDeleteLead,
  useGetAdminContent, useGetAdminSettings, useGetAdminStats, useGetLead, useListAdminContent,
  useListAdminUsers, useListAudit, useListLeads, useRemoveAdminUser, useTestSmtp,
  useUpdateContent, useUpdateLead, useUpdateSettings,
  type AdminMe, type ContentInput, type ContentItem, type KeyFigure, type LegalInfo, type SettingsInput,
} from '@workspace/api-client-react';
import {
  Activity, ArrowLeft, BookOpen, ChevronDown, ChevronUp, CircleHelp,
  LayoutDashboard, LogOut, Mail, Plus, Search, Settings, Shield, Trash2, Users,
} from 'lucide-react';
import {
  Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';

const BLUE = '#245BFF', TEAL = '#00C9B7';
const statuses: Record<string, string> = {
  nouveau: 'Nouveau', a_qualifier: 'À qualifier', qualifie: 'Qualifié',
  rdv_planifie: 'Rendez-vous planifié', proposition_envoyee: 'Proposition envoyée',
  gagne: 'Gagné', perdu: 'Perdu', archive: 'Archivé',
};
const typeLabels: Record<string, string> = {
  offer: 'Offres', technology: 'Technologies', partner: 'Partenaires', usecase: "Cas d'usage",
  article: 'Articles', sector: 'Pages sectorielles', page: 'Pages', innovation: 'Innovation',
};
const typeSkeletons: Record<string, Record<string, unknown>> = {
  offer: { number: '', shortTitle: '', image: '', heroTitle: '', heroLede: '', stakes: [], challenges: [], services: [], methodology: [], deliverables: [], technologies: [], examples: [], benefits: [], faq: [], relatedOffers: [], ctaLabel: '' },
  technology: { vendor: '', image: '', heroTitle: '', heroLede: '', overview: [], capabilities: [], components: [], whenToUse: [], approach: [], relatedOffers: [], relatedUseCases: [], faq: [], sources: [] },
  sector: { image: '', heroTitle: '', heroLede: '', editorial: [], stakes: [], challenges: [], useCaseHighlights: [], useCases: [], technologies: [], kpis: [], relatedOffers: [], ctaLabel: '' },
  usecase: { sectors: [], functions: [], technologies: [], solutionType: '', context: '', problem: '', solution: '', architecture: [], dataNeeded: [], steps: [], benefits: [], kpis: [], relatedOffers: [] },
  article: { author: '', publishedAt: '', updatedAt: '', category: '', readingMinutes: 0, keyAnswer: '', sections: [], faq: [], sources: [], relatedOffers: [], relatedArticles: [] },
  page: { eyebrow: '', image: '', heroTitle: '', heroLede: '', sections: [], faq: [], relatedOffers: [], ctaLabel: '' },
  innovation: { eyebrow: '', image: '', heroTitle: '', heroLede: '', sections: [], faq: [], relatedOffers: [], ctaLabel: '' },
  partner: { group: 'Autres technologies', solutions: [], relationship: 'maitrisee', documentation: '' },
};

function errorMessage(error: unknown) {
  const err = error as { data?: { error?: string }; message?: string };
  return err?.data?.error || err?.message || 'Une erreur est survenue. Réessayez.';
}
function Notice({ error }: { error: unknown }) {
  return error ? <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{errorMessage(error)}</div> : null;
}
function Loading() { return <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500" role="status">Chargement des données…</div>; }
function Empty({ children }: { children: ReactNode }) { return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">{children}</div>; }
function PageTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight text-[#071526]">{title}</h1>{description && <p className="mt-1 text-sm text-slate-600">{description}</p>}</div>{action}</div>;
}
function Btn({ children, onClick, type = 'button', variant = 'primary', disabled = false }: { children: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; variant?: 'primary' | 'secondary' | 'danger'; disabled?: boolean }) {
  const color = variant === 'primary' ? 'bg-[#245BFF] text-white hover:bg-[#1949d8]' : variant === 'danger' ? 'border border-red-200 bg-white text-red-700 hover:bg-red-50' : 'border border-slate-300 bg-white text-[#17212D] hover:bg-slate-50';
  return <button data-testid="button-action" type={type} disabled={disabled} onClick={onClick} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${color}`}>{children}</button>;
}
function Field({ label, value, onChange, type = 'text', placeholder, maxLength, multiline = false }: { label: string; value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string; maxLength?: number; multiline?: boolean }) {
  const cls = 'mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#17212D] outline-none focus:border-[#245BFF] focus:ring-2 focus:ring-blue-100';
  return <label className="block text-sm font-medium text-[#17212D]">{label}{multiline ? <textarea className={cls} rows={4} value={value} onChange={e => onChange(e.target.value)} maxLength={maxLength} placeholder={placeholder} /> : <input className={cls} type={type} value={value} onChange={e => onChange(e.target.value)} maxLength={maxLength} placeholder={placeholder} />}{maxLength !== undefined && <span className="mt-1 block text-right text-xs font-normal text-slate-500">{String(value).length}/{maxLength}</span>}</label>;
}
function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return <label className="block text-sm font-medium text-[#17212D]">{label}<select className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#245BFF] focus:ring-2 focus:ring-blue-100" value={value} onChange={e => onChange(e.target.value)}>{options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select></label>;
}
function Panel({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</section>; }

function Shell({ me, onSignOut, children }: { me: AdminMe; onSignOut: () => void; children: ReactNode }) {
  const [location] = useLocation();
  const admin = me.role === 'admin';
  const items = [
    { href: '/admin', label: 'Vue d’ensemble', icon: LayoutDashboard, show: true },
    { href: '/admin/prospects', label: 'Prospects', icon: Users, show: me.role === 'admin' || me.role === 'sales' },
    { href: '/admin/contenus', label: 'Contenus', icon: BookOpen, show: me.role === 'admin' || me.role === 'editor' },
    { href: '/admin/parametres', label: 'Paramètres', icon: Settings, show: admin },
    { href: '/admin/utilisateurs', label: 'Utilisateurs', icon: Shield, show: admin },
    { href: '/admin/journal', label: 'Journal', icon: Activity, show: admin },
  ].filter(item => item.show);
  return <div className="min-h-screen bg-[#F4F7FA] text-[#17212D] md:flex">
    <aside className="w-full shrink-0 bg-[#071526] text-white md:min-h-screen md:w-64">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 md:block"><Link href="/admin" className="text-lg font-bold tracking-tight text-white">BEAVER <span className="text-[#00C9B7]">DATA</span><span className="block text-[10px] font-medium tracking-[.24em] text-slate-400">BACK-OFFICE</span></Link><button aria-label="Se déconnecter" data-testid="button-sign-out" onClick={onSignOut} className="rounded p-2 text-slate-300 hover:bg-white/10 md:hidden"><LogOut size={18} /></button></div>
      <nav aria-label="Navigation principale" className="flex gap-1 overflow-x-auto px-3 py-3 md:block md:space-y-1 md:py-5">{items.map(item => { const Icon = item.icon; const active = item.href === '/admin' ? location === '/admin' : location.startsWith(item.href); return <Link key={item.href} href={item.href} className={`flex shrink-0 items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${active ? 'bg-[#245BFF] text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}><Icon size={17} aria-hidden="true" />{item.label}</Link>; })}</nav>
      <div className="hidden px-5 pt-6 md:block"><div className="border-t border-white/10 pt-4 text-xs text-slate-400"><div className="truncate text-sm text-white">{me.email}</div><div className="mt-1 capitalize">{me.role}</div><button data-testid="button-sign-out" onClick={onSignOut} className="mt-4 inline-flex items-center gap-2 hover:text-white"><LogOut size={15} /> Se déconnecter</button></div></div>
    </aside>
    <main className="min-w-0 flex-1"><div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">{children}</div></main>
  </div>;
}

function Dashboard() {
  const { data, isLoading, error } = useGetAdminStats();
  if (isLoading) return <><PageTitle title="Vue d’ensemble" description="Activité commerciale et performance du site" /><Loading /></>;
  if (error || !data) return <><PageTitle title="Vue d’ensemble" /><Notice error={error || new Error('Aucune donnée disponible.')} /></>;
  const cards = [['Prospects au total', data.totalLeads], ['Diagnostics réalisés', data.totalDiagnostics], ['Nouveaux prospects', data.newLeads], ['Taux de transformation', data.wonRate == null ? '—' : `${data.wonRate}%`], ['Conversion diagnostic', data.diagnosticConversionRate == null ? '—' : `${data.diagnosticConversionRate}%`]];
  const chart = (title: string, buckets: { label: string; count: number }[] | undefined, color = BLUE) => <Panel><h2 className="mb-4 text-sm font-semibold">{title}</h2>{buckets?.length ? <div className="h-56" role="img" aria-label={`Graphique : ${title}`}><ResponsiveContainer width="100%" height="100%"><BarChart data={buckets} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="label" tick={{ fontSize: 11 }} interval={0} angle={-20} textAnchor="end" height={55} /><YAxis allowDecimals={false} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="count" fill={color} radius={[4, 4, 0, 0]}>{buckets.map((_, i) => <Cell key={i} fill={i % 2 ? color : TEAL} />)}</Bar></BarChart></ResponsiveContainer></div> : <Empty>Données insuffisantes pour afficher ce graphique.</Empty>}</Panel>;
  return <><PageTitle title="Vue d’ensemble" description="Indicateurs clés de votre activité." /><div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{cards.map(([label, value]) => <Panel key={String(label)} className="p-4"><div className="text-xs font-medium text-slate-500">{label}</div><div className="mt-2 text-2xl font-bold text-[#071526]">{value}</div></Panel>)}</div><div className="grid gap-4 xl:grid-cols-2">{chart('Évolution des prospects', data.overTime)}{chart('Répartition par statut', data.byStatus)}{chart('Domaines d’expertise', data.byExpertise)}{chart('Secteurs', data.bySector)}{chart('Origines des prospects', data.bySource, TEAL)}</div></>;
}

function LeadList() {
  const [filters, setFilters] = useState({ search: '', status: '', source: '', sector: '', expertise: '' });
  const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) as { search?: string; status?: string; source?: string; sector?: string; expertise?: string };
  const { data, isLoading, error } = useListLeads(params);
  const csv = import.meta.env.BASE_URL + 'api/admin/leads.csv' + (new URLSearchParams(params).size ? `?${new URLSearchParams(params).toString()}` : '');
  const set = (key: keyof typeof filters, val: string) => setFilters(old => ({ ...old, [key]: val }));
  return <><PageTitle title="Prospects" description="Recherchez et qualifiez les demandes entrantes." action={<a data-testid="link-export-csv" href={csv} className="inline-flex min-h-10 items-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold hover:bg-slate-50">Exporter en CSV</a>} /><Panel className="mb-5"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><label className="relative block text-sm font-medium">Recherche<input data-testid="input-lead-search" className="mt-1 w-full rounded-md border border-slate-300 py-2 pl-9 pr-3 text-sm" placeholder="Nom, entreprise, e-mail" value={filters.search} onChange={e => set('search', e.target.value)} /><Search className="absolute left-3 top-9 text-slate-400" size={15} /></label><SelectField label="Statut" value={filters.status} onChange={v => set('status', v)} options={[['', 'Tous les statuts'], ...Object.entries(statuses)]} /><Field label="Source UTM" value={filters.source} onChange={v => set('source', v)} placeholder="Ex. LinkedIn" /><Field label="Secteur" value={filters.sector} onChange={v => set('sector', v)} /><Field label="Expertise" value={filters.expertise} onChange={v => set('expertise', v)} /></div></Panel>
    {isLoading ? <Loading /> : error ? <Notice error={error} /> : !data?.length ? <Empty>Aucun prospect ne correspond à ces critères.</Empty> : <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Prospect</th><th className="px-4 py-3">Entreprise</th><th className="px-4 py-3">Expertise</th><th className="px-4 py-3">Origine</th><th className="px-4 py-3">Statut</th><th className="px-4 py-3">Date</th><th className="px-4 py-3"><span className="sr-only">Action</span></th></tr></thead><tbody className="divide-y divide-slate-100">{data.map(lead => <tr key={lead.id} className="hover:bg-slate-50"><td className="px-4 py-3"><div className="font-semibold">{lead.firstName} {lead.lastName}</div><div className="text-xs text-slate-500">{lead.email}</div></td><td className="px-4 py-3">{lead.company || '—'}</td><td className="px-4 py-3">{lead.expertise || '—'}</td><td className="px-4 py-3">{lead.utmSource || lead.sourcePage || '—'}</td><td className="px-4 py-3"><span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-800">{statuses[lead.status] || lead.status}</span></td><td className="px-4 py-3 text-slate-500">{new Date(lead.createdAt).toLocaleDateString('fr-FR')}</td><td className="px-4 py-3"><Link href={`/admin/prospects/${lead.id}`} className="font-semibold text-[#245BFF] hover:underline">Ouvrir<span className="sr-only"> le prospect {lead.firstName} {lead.lastName}</span></Link></td></tr>)}</tbody></table></Panel>}</>;
}

function LeadDetailPage({ admin }: { admin: boolean }) {
  const { id = '' } = useParams<{ id: string }>();
  const leadId = Number(id);
  const qc = useQueryClient();
  const [, setLocation] = useLocation();
  const { data, isLoading, error } = useGetLead(leadId, { query: { queryKey: getGetLeadQueryKey(leadId), enabled: Number.isFinite(leadId) } });
  const update = useUpdateLead(), noteMutation = useAddLeadNote(), remove = useDeleteLead();
  const [note, setNote] = useState('');
  const [confirm, setConfirm] = useState(false);
  const lead = data?.lead;
  const updateField = (field: 'status' | 'owner', value: string) => update.mutate({ id: leadId, data: { [field]: value } }, { onSuccess: () => { void qc.invalidateQueries({ queryKey: getGetLeadQueryKey(leadId) }); void qc.invalidateQueries({ queryKey: getListLeadsQueryKey() }); } });
  if (isLoading) return <><Link className="mb-4 inline-flex items-center gap-2 text-sm text-[#245BFF]" href="/admin/prospects"><ArrowLeft size={16} /> Retour aux prospects</Link><Loading /></>;
  if (error || !lead) return <><Link className="mb-4 inline-flex items-center gap-2 text-sm text-[#245BFF]" href="/admin/prospects"><ArrowLeft size={16} /> Retour aux prospects</Link><Notice error={error || new Error('Prospect introuvable.')} /></>;
  const details = [['E-mail', lead.email], ['Téléphone', lead.phone], ['Fonction', lead.jobTitle], ['Secteur', lead.sector], ['Taille de l’entreprise', lead.companySize], ['Pays', lead.country], ['Budget', lead.budget], ['Échéance', lead.timeline], ['Sujet', lead.subject], ['Expertise', lead.expertise]];
  return <><Link className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#245BFF] hover:underline" href="/admin/prospects"><ArrowLeft size={16} /> Retour aux prospects</Link><PageTitle title={`${lead.firstName} ${lead.lastName}`} description={`${lead.company || 'Entreprise non renseignée'} · créé le ${new Date(lead.createdAt).toLocaleString('fr-FR')}`} action={admin ? <Btn variant="danger" onClick={() => setConfirm(true)}><Trash2 size={16} /> Effacer (RGPD)</Btn> : undefined} /><Notice error={update.error || noteMutation.error || remove.error} /><div className="grid gap-4 xl:grid-cols-[1.4fr_.8fr]"><div className="space-y-4"><Panel><h2 className="mb-4 text-base font-semibold">Coordonnées et demande</h2><div className="grid gap-4 sm:grid-cols-2">{details.map(([k,v]) => <div key={k}><div className="text-xs text-slate-500">{k}</div><div className="mt-1 text-sm font-medium">{v || '—'}</div></div>)}</div><div className="mt-5 border-t border-slate-100 pt-4"><div className="text-xs text-slate-500">Message</div><p className="mt-2 whitespace-pre-wrap text-sm leading-6">{lead.message || 'Aucun message.'}</p></div></Panel><Panel><h2 className="mb-3 text-base font-semibold">Notes internes</h2><form className="mb-4 flex flex-col gap-2 sm:flex-row" onSubmit={e => { e.preventDefault(); if (!note.trim()) return; noteMutation.mutate({ id: leadId, data: { body: note.trim() } }, { onSuccess: () => { setNote(''); void qc.invalidateQueries({ queryKey: getGetLeadQueryKey(leadId) }); } }); }}><textarea aria-label="Nouvelle note" className="min-h-12 flex-1 rounded-md border border-slate-300 p-3 text-sm" value={note} onChange={e => setNote(e.target.value)} placeholder="Ajouter une note…" /><Btn type="submit" disabled={!note.trim() || noteMutation.isPending}>Ajouter</Btn></form>{data.notes.length ? <ul className="space-y-3">{data.notes.map(n => <li key={n.id} className="border-t border-slate-100 pt-3"><p className="whitespace-pre-wrap text-sm">{n.body}</p><p className="mt-1 text-xs text-slate-500">{n.author} · {new Date(n.createdAt).toLocaleString('fr-FR')}</p></li>)}</ul> : <p className="text-sm text-slate-500">Aucune note pour le moment.</p>}</Panel><Panel><h2 className="mb-3 text-base font-semibold">Historique</h2>{data.history.length ? <ol className="space-y-3">{data.history.map(item => <li key={item.id} className="border-l-2 border-[#00C9B7] pl-3"><p className="text-sm">{item.description}</p><p className="mt-1 text-xs text-slate-500">{item.author} · {new Date(item.createdAt).toLocaleString('fr-FR')}</p></li>)}</ol> : <p className="text-sm text-slate-500">Aucun événement enregistré.</p>}</Panel></div><div className="space-y-4"><Panel><h2 className="mb-4 text-base font-semibold">Suivi commercial</h2><SelectField label="Statut" value={lead.status} onChange={v => updateField('status', v)} options={Object.entries(statuses)} /><label className="mt-4 block text-sm font-medium">Responsable (e-mail)<input aria-label="Responsable (e-mail)" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" key={lead.owner} defaultValue={lead.owner} onBlur={e => { if (e.target.value !== lead.owner) updateField('owner', e.target.value); }} /></label>{update.isPending && <p className="mt-2 text-xs text-slate-500">Enregistrement…</p>}</Panel><Panel><h2 className="mb-4 text-base font-semibold">Origine et consentement</h2><Info label="Page d’origine" value={lead.sourcePage} /><Info label="Source UTM" value={lead.utmSource} /><Info label="Support UTM" value={lead.utmMedium} /><Info label="Campagne UTM" value={lead.utmCampaign} /><Info label="Score diagnostic" value={lead.diagnosticScore == null ? '' : String(lead.diagnosticScore)} /><Info label="Consentement commercial" value={lead.commercialConsent ? 'Oui' : 'Non'} /></Panel></div></div>
    {confirm && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071526]/60 p-4" role="dialog" aria-modal="true" aria-labelledby="delete-lead-heading"><div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"><h2 id="delete-lead-heading" className="text-lg font-semibold">Effacer définitivement ce prospect ?</h2><p className="mt-2 text-sm text-slate-600">Cette action réalise l’effacement RGPD des données du prospect et ne peut pas être annulée.</p><div className="mt-6 flex justify-end gap-2"><Btn variant="secondary" onClick={() => setConfirm(false)}>Annuler</Btn><Btn variant="danger" disabled={remove.isPending} onClick={() => remove.mutate({ id: leadId }, { onSuccess: () => { void qc.invalidateQueries({ queryKey: getListLeadsQueryKey() }); setLocation('/admin/prospects'); } })}>{remove.isPending ? 'Effacement…' : 'Confirmer l’effacement'}</Btn></div></div></div>}</>;
}
function Info({ label, value }: { label: string; value?: string }) { return <div className="mb-3"><div className="text-xs text-slate-500">{label}</div><div className="mt-1 break-words text-sm">{value || '—'}</div></div>; }

function labelFromKey(key: string) { return key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').replace(/^./, s => s.toUpperCase()); }
function setAtPath(root: unknown, path: (string | number)[], value: unknown): unknown {
  if (!path.length) return value;
  const [head, ...tail] = path;
  if (Array.isArray(root)) { const next = [...root]; next[Number(head)] = setAtPath(next[Number(head)], tail, value); return next; }
  const object = { ...((root && typeof root === 'object' ? root : {}) as Record<string, unknown>) };
  object[String(head)] = setAtPath(object[String(head)], tail, value);
  return object;
}
function sampleFor(value: unknown): unknown { if (typeof value === 'string') return ''; if (typeof value === 'number') return 0; if (typeof value === 'boolean') return false; if (Array.isArray(value)) return []; if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value as object).map(k => [k, sampleFor((value as Record<string, unknown>)[k])])); return ''; }
function sampleForArray(path: (string | number)[], current: unknown[]) {
  if (current.length) return sampleFor(current[0]);
  const key = String(path[path.length - 1] || '');
  if (key === 'faq') return { q: '', a: '' };
  if (['challenges', 'methodology', 'benefits', 'capabilities', 'approach', 'steps', 'stakes', 'useCaseHighlights', 'examples'].includes(key)) return { title: '', text: '' };
  if (key === 'services') return { title: '', items: [] };
  if (key === 'editorial') return { title: '', paragraphs: [] };
  if (key === 'kpis') return { name: '', description: '' };
  if (key === 'architecture') return { layer: '', detail: '' };
  if (key === 'sources') return { label: '', url: '' };
  if (key === 'sections') return { heading: '', paragraphs: [], bullets: [], subsections: [] };
  return '';
}
function StructuredEditor({ value, onChange, path = [], depth = 0 }: { value: unknown; onChange: (path: (string | number)[], value: unknown) => void; path?: (string | number)[]; depth?: number }) {
  if (Array.isArray(value)) return <div className={`${depth ? 'ml-3 border-l border-slate-200 pl-3' : ''} space-y-2`}><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-600">{path.length ? labelFromKey(String(path[path.length - 1])) : 'Données'}</span><button type="button" aria-label="Ajouter un élément" className="rounded border border-slate-300 px-2 py-1 text-xs hover:bg-slate-50" onClick={() => onChange(path, [...value, sampleForArray(path, value)])}><Plus size={13} className="inline" /> Ajouter</button></div>{value.map((item, i) => <div key={i} className="rounded-md border border-slate-200 bg-slate-50 p-3"><div className="mb-2 flex justify-end gap-1"><button type="button" aria-label="Remonter l’élément" disabled={i === 0} className="rounded p-1 hover:bg-white disabled:opacity-30" onClick={() => { const a = [...value]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; onChange(path, a); }}><ChevronUp size={15} /></button><button type="button" aria-label="Descendre l’élément" disabled={i === value.length - 1} className="rounded p-1 hover:bg-white disabled:opacity-30" onClick={() => { const a = [...value]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; onChange(path, a); }}><ChevronDown size={15} /></button><button type="button" aria-label="Supprimer l’élément" className="rounded p-1 text-red-700 hover:bg-red-50" onClick={() => onChange(path, value.filter((_, ix) => ix !== i))}><Trash2 size={14} /></button></div><StructuredEditor value={item} path={[...path, i]} depth={depth + 1} onChange={onChange} /></div>)}</div>;
  if (value && typeof value === 'object') return <div className={`${depth ? 'ml-3 border-l border-slate-200 pl-3' : ''} space-y-3`}>{Object.entries(value as Record<string, unknown>).map(([key, val]) => <div key={key}><div className="mb-1 text-xs font-semibold text-slate-600">{labelFromKey(key)}</div><StructuredEditor value={val} path={[...path, key]} depth={depth + 1} onChange={onChange} /></div>)}</div>;
  if (typeof value === 'boolean') return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value} onChange={e => onChange(path, e.target.checked)} />{value ? 'Activé' : 'Désactivé'}</label>;
  if (typeof value === 'number') return <input type="number" aria-label={labelFromKey(String(path[path.length - 1] ?? 'Valeur'))} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" value={value} onChange={e => onChange(path, Number(e.target.value))} />;
  const text = String(value ?? '');
  return text.length > 100 || text.includes('\n') ? <textarea aria-label={labelFromKey(String(path[path.length - 1] ?? 'Texte'))} rows={3} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" value={text} onChange={e => onChange(path, e.target.value)} /> : <input aria-label={labelFromKey(String(path[path.length - 1] ?? 'Valeur'))} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" value={text} onChange={e => onChange(path, e.target.value)} />;
}

function ContentEditor({ itemId, initial, close }: { itemId?: number; initial?: ContentItem; close: () => void }) {
  const qc = useQueryClient();
  const detail = useGetAdminContent(itemId ?? 0, { query: { queryKey: getGetAdminContentQueryKey(itemId ?? 0), enabled: itemId !== undefined } });
  const existing = detail.data || initial;
  const create = useCreateContent(), update = useUpdateContent();
  const [form, setForm] = useState<ContentInput>(() => ({
    type: initial?.type || 'offer', title: initial?.title || '', slug: initial?.slug || '', summary: initial?.summary || '',
    status: initial?.status || 'draft', position: initial?.position || 0, seoTitle: initial?.seoTitle || '', seoDescription: initial?.seoDescription || '',
    data: initial?.data || typeSkeletons.offer,
  }));
  const [raw, setRaw] = useState(false);
  const [rawText, setRawText] = useState(() => JSON.stringify(initial?.data || typeSkeletons.offer, null, 2));
  const [jsonError, setJsonError] = useState('');
  const updateForm = (key: keyof ContentInput, value: unknown) => setForm(old => ({ ...old, [key]: value }));
  if (itemId !== undefined && detail.isLoading && !existing) return <Loading />;
  if (itemId !== undefined && detail.error && !existing) return <Notice error={detail.error} />;
  const submit = (e: FormEvent) => {
    e.preventDefault(); let payload = form;
    if (raw) { try { payload = { ...form, data: JSON.parse(rawText) }; } catch { setJsonError('Le JSON est invalide.'); return; } }
    const done = () => { void qc.invalidateQueries({ queryKey: getListAdminContentQueryKey() }); if (itemId !== undefined) void qc.invalidateQueries({ queryKey: getGetAdminContentQueryKey(itemId) }); close(); };
    if (itemId === undefined) create.mutate({ data: payload }, { onSuccess: done }); else update.mutate({ id: itemId, data: payload }, { onSuccess: done });
  };
  const serverError = create.error || update.error;
  return <form onSubmit={submit} className="space-y-4"><PageTitle title={itemId === undefined ? 'Nouveau contenu' : 'Modifier le contenu'} action={<Btn variant="secondary" onClick={close}>Fermer</Btn>} />
    <Notice error={serverError} />{jsonError && <div role="alert" className="text-sm text-red-700">{jsonError}</div>}
    <Panel><div className="grid gap-4 md:grid-cols-2"><SelectField label="Type" value={form.type} onChange={v => { updateForm('type', v); if (itemId === undefined) updateForm('data', typeSkeletons[v] || {}); }} options={Object.entries(typeLabels).map(([k,v]) => [k,v])} /><Field label="Titre" value={form.title} onChange={v => updateForm('title', v)} maxLength={200} /><Field label="Slug" value={form.slug} onChange={v => updateForm('slug', v)} maxLength={120} /><SelectField label="Publication" value={form.status} onChange={v => updateForm('status', v)} options={[['draft','Brouillon'],['published','Publié']]} /><Field label="Position" type="number" value={form.position} onChange={v => updateForm('position', Number(v))} /><div className="md:col-span-2"><Field label="Résumé" value={form.summary} onChange={v => updateForm('summary', v)} maxLength={1000} multiline /></div><Field label="Titre SEO" value={form.seoTitle} onChange={v => updateForm('seoTitle', v)} maxLength={200} /><Field label="Description SEO" value={form.seoDescription} onChange={v => updateForm('seoDescription', v)} maxLength={400} multiline /></div></Panel>
    {form.type === 'partner' && <Panel><h2 className="mb-4 font-semibold">Relation partenaire</h2><SelectField label="Niveau de relation" value={String(form.data.relationship || 'maitrisee')} onChange={v => updateForm('data', { ...form.data, relationship: v })} options={[['maitrisee','Technologie maîtrisée'],['partenaire-confirme','Partenaire technologique confirmé'],['partenaire-certifie','Partenaire certifié confirmé']]} />{form.data.relationship !== 'maitrisee' && <div className="mt-4"><Field label="Documentation" value={String(form.data.documentation || '')} onChange={v => updateForm('data', { ...form.data, documentation: v })} placeholder="Lien ou référence documentaire" /></div>}</Panel>}
    <Panel><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">Données structurées</h2><p className="mt-1 text-xs text-slate-500">Champs, listes, visuels, FAQ et sections de la page.</p></div><button type="button" className="rounded border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50" onClick={() => { if (!raw) setRawText(JSON.stringify(form.data, null, 2)); setRaw(!raw); setJsonError(''); }}>{raw ? 'Éditeur guidé' : 'JSON avancé'}</button></div>{raw ? <textarea aria-label="JSON avancé" className="min-h-72 w-full rounded-md border border-slate-300 p-3 font-mono text-xs" value={rawText} onChange={e => { setRawText(e.target.value); try { updateForm('data', JSON.parse(e.target.value)); setJsonError(''); } catch { setJsonError('Le JSON saisi est invalide.'); } }} /> : <StructuredEditor value={form.data} onChange={(path, value) => updateForm('data', setAtPath(form.data, path, value) as Record<string, unknown>)} />}</Panel>
    <div className="flex justify-end"><Btn type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? 'Enregistrement…' : 'Enregistrer le contenu'}</Btn></div>
  </form>;
}

function ContentList() {
  const qc = useQueryClient();
  const { data, isLoading, error } = useListAdminContent();
  const remove = useDeleteContent();
  const [type, setType] = useState('');
  const [editing, setEditing] = useState<ContentItem | null | 'new'>(null);
  const filtered = useMemo(() => (data || []).filter(item => !type || item.type === type), [data, type]);
  if (editing) return <><ContentEditor itemId={editing === 'new' ? undefined : editing.id} initial={editing === 'new' ? undefined : editing} close={() => setEditing(null)} /></>;
  return <><PageTitle title="Contenus" description="Gérez les pages, offres et ressources publiées." action={<Btn onClick={() => setEditing('new')}><Plus size={16} /> Créer un contenu</Btn>} /><Notice error={remove.error} /><Panel className="mb-5 max-w-sm"><SelectField label="Filtrer par type" value={type} onChange={setType} options={[['','Tous les types'], ...Object.entries(typeLabels)]} /></Panel>{isLoading ? <Loading /> : error ? <Notice error={error} /> : !filtered.length ? <Empty>Aucun contenu pour ce filtre.</Empty> : <div className="grid gap-3">{filtered.map(item => <Panel key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4"><div className="min-w-0"><div className="mb-1 flex flex-wrap items-center gap-2"><span className="text-xs font-semibold uppercase tracking-wide text-[#245BFF]">{typeLabels[item.type] || item.type}</span><span className={`rounded-full px-2 py-0.5 text-xs ${item.status === 'published' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>{item.status === 'published' ? 'Publié' : 'Brouillon'}</span></div><h2 className="font-semibold">{item.title}</h2><p className="text-xs text-slate-500">/{item.slug} · position {item.position}</p></div><div className="flex gap-2"><Btn variant="secondary" onClick={() => setEditing(item)}>Modifier</Btn><Btn variant="danger" disabled={remove.isPending} onClick={() => { if (window.confirm(`Supprimer « ${item.title} » ?`)) remove.mutate({ id: item.id }, { onSuccess: () => { void qc.invalidateQueries({ queryKey: getListAdminContentQueryKey() }); } }); }}><Trash2 size={15} /> Supprimer</Btn></div></Panel>)}</div>}</>;
}

function SettingsPage() {
  const qc = useQueryClient();
  const { data, isLoading, error } = useGetAdminSettings();
  const mutation = useUpdateSettings(), smtp = useTestSmtp();
  const [form, setForm] = useState<SettingsInput | null>(null);
  const [smtpResult, setSmtpResult] = useState('');
  if (isLoading) return <><PageTitle title="Paramètres" /><Loading /></>;
  if (error || !data) return <><PageTitle title="Paramètres" /><Notice error={error || new Error('Paramètres indisponibles.')} /></>;
  const value = form || data.settings;
  const field = (key: keyof typeof data.settings, v: string | number) => setForm({ ...value, [key]: key === 'retentionMonths' ? Number(v) : v });
  const legalKeys: (keyof LegalInfo)[] = ['companyName','legalForm','capital','siren','siret','vatNumber','headOffice','publicationDirector','publicationContact','hostingProvider','hostingAddress'];
  return <><PageTitle title="Paramètres" description="Coordonnées publiques, informations légales et conservation des données." /><Notice error={mutation.error || smtp.error} />{mutation.isSuccess && <div role="status" className="mb-4 rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">Les paramètres ont été enregistrés.</div>}
    <form className="space-y-4" onSubmit={e => { e.preventDefault(); mutation.mutate({ data: value }, { onSuccess: () => { setForm(null); void qc.invalidateQueries({ queryKey: getGetAdminSettingsQueryKey() }); } }); }}>
      <Panel><h2 className="mb-4 font-semibold">Coordonnées et liens</h2><div className="grid gap-4 md:grid-cols-2"><Field label="E-mail de contact" value={value.contactEmail} onChange={v => field('contactEmail',v)} /><Field label="Téléphone" value={value.phone} onChange={v => field('phone',v)} /><Field label="Adresse" value={value.address} onChange={v => field('address',v)} /><Field label="LinkedIn" value={value.linkedinUrl} onChange={v => field('linkedinUrl',v)} /><Field label="Lien de prise de rendez-vous" value={value.bookingUrl} onChange={v => field('bookingUrl',v)} /><Field label="URL de la photo du fondateur" value={value.founderPhotoUrl} onChange={v => field('founderPhotoUrl',v)} /></div></Panel>
      <Panel><h2 className="mb-4 font-semibold">Chiffres clés</h2><div className="space-y-3">{value.keyFigures.map((figure: KeyFigure, i: number) => <div className="grid gap-2 rounded border border-slate-200 p-3 sm:grid-cols-[1fr_1fr_1fr_2fr_auto]" key={i}><Field label="Valeur" type="number" value={figure.value} onChange={v => setForm({ ...value, keyFigures: value.keyFigures.map((f: KeyFigure, ix: number) => ix === i ? { ...f, value: Number(v) } : f) })} /><Field label="Préfixe" value={figure.prefix} onChange={v => setForm({ ...value, keyFigures: value.keyFigures.map((f: KeyFigure, ix: number) => ix === i ? { ...f, prefix: v } : f) })} /><Field label="Suffixe" value={figure.suffix} onChange={v => setForm({ ...value, keyFigures: value.keyFigures.map((f: KeyFigure, ix: number) => ix === i ? { ...f, suffix: v } : f) })} /><Field label="Libellé" value={figure.label} onChange={v => setForm({ ...value, keyFigures: value.keyFigures.map((f: KeyFigure, ix: number) => ix === i ? { ...f, label: v } : f) })} /><button type="button" aria-label="Supprimer ce chiffre clé" className="self-end rounded p-2 text-red-700 hover:bg-red-50" onClick={() => setForm({ ...value, keyFigures: value.keyFigures.filter((_: KeyFigure, ix: number) => ix !== i) })}><Trash2 size={16} /></button></div>)}</div><Btn variant="secondary" onClick={() => setForm({ ...value, keyFigures: [...value.keyFigures, { value: 0, prefix: '', suffix: '', label: '' }] })}><Plus size={15} /> Ajouter un chiffre clé</Btn></Panel>
      <Panel><h2 className="mb-4 font-semibold">Informations légales</h2><div className="grid gap-4 md:grid-cols-2">{legalKeys.map(key => <Field key={key} label={labelFromKey(key)} value={value.legal[key]} onChange={v => setForm({ ...value, legal: { ...value.legal, [key]: v } })} />)}</div></Panel>
      <Panel className="max-w-lg"><h2 className="mb-4 font-semibold">Conservation des données</h2><Field label="Durée de conservation (mois)" type="number" value={value.retentionMonths} onChange={v => field('retentionMonths',v)} /></Panel>
      <div className="flex justify-end"><Btn type="submit" disabled={mutation.isPending}>{mutation.isPending ? 'Enregistrement…' : 'Enregistrer les paramètres'}</Btn></div>
    </form>
    <Panel className="mt-5"><h2 className="mb-2 font-semibold">Intégration e-mail</h2><p className="text-sm text-slate-600">Configuration SMTP : <strong className={data.smtpConfigured ? 'text-emerald-700' : 'text-amber-700'}>{data.smtpConfigured ? 'configurée' : 'incomplète'}</strong></p><p className="mt-2 text-sm text-slate-600">Expéditeur : {data.emailFrom || 'Non défini'} · Destinataire des notifications : {data.notificationRecipient || 'Non défini'}</p><p className="mt-3 text-sm text-slate-600">Les valeurs SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, CONTACT_EMAIL et ADMIN_EMAIL sont configurées dans les Secrets du projet. Ne saisissez aucun mot de passe ici.</p><div className="mt-4 flex flex-wrap items-center gap-3"><Btn variant="secondary" disabled={smtp.isPending} onClick={() => smtp.mutate(undefined, { onSuccess: result => setSmtpResult(result.message) })}><Mail size={16} />{smtp.isPending ? 'Test en cours…' : 'Tester l’envoi SMTP'}</Btn>{smtpResult && <span role="status" className="text-sm text-slate-600">{smtpResult}</span>}</div></Panel>
  </>;
}

function UsersPage() {
  const qc = useQueryClient();
  const { data, isLoading, error } = useListAdminUsers();
  const add = useAddAdminUser(), remove = useRemoveAdminUser();
  const [email, setEmail] = useState(''), [role, setRole] = useState('sales');
  return <><PageTitle title="Utilisateurs" description="Accès et rôles du back-office." /><Notice error={add.error || remove.error} /><Panel className="mb-5"><form className="grid gap-3 md:grid-cols-[1fr_220px_auto]" onSubmit={e => { e.preventDefault(); add.mutate({ data: { email, role } }, { onSuccess: () => { setEmail(''); void qc.invalidateQueries({ queryKey: getListAdminUsersQueryKey() }); } }); }}><Field label="Adresse e-mail" value={email} onChange={setEmail} type="email" placeholder="nom@exemple.fr" /><SelectField label="Rôle" value={role} onChange={setRole} options={[['admin','Administrateur'],['sales','Commercial'],['editor','Éditeur']]} /><div className="self-end"><Btn type="submit" disabled={!email || add.isPending}><Plus size={16} /> Ajouter</Btn></div></form></Panel>{isLoading ? <Loading /> : error ? <Notice error={error} /> : !data?.length ? <Empty>Aucun utilisateur autorisé.</Empty> : <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-4 py-3">Adresse e-mail</th><th className="px-4 py-3">Rôle</th><th className="px-4 py-3">Ajouté le</th><th className="px-4 py-3">Action</th></tr></thead><tbody className="divide-y divide-slate-100">{data.map(user => <tr key={user.id}><td className="px-4 py-3 font-medium">{user.email}</td><td className="px-4 py-3 capitalize">{user.role}</td><td className="px-4 py-3">{new Date(user.createdAt).toLocaleDateString('fr-FR')}</td><td className="px-4 py-3"><Btn variant="danger" disabled={remove.isPending} onClick={() => { if (window.confirm(`Retirer l’accès à ${user.email} ?`)) remove.mutate({ id: user.id }, { onSuccess: () => { void qc.invalidateQueries({ queryKey: getListAdminUsersQueryKey() }); } }); }}><Trash2 size={14} /> Retirer</Btn></td></tr>)}</tbody></table></Panel>}</>;
}
function AuditPage() {
  const { data, isLoading, error } = useListAudit();
  return <><PageTitle title="Journal d’activité" description="Historique des actions réalisées dans le back-office." />{isLoading ? <Loading /> : error ? <Notice error={error} /> : !data?.length ? <Empty>Aucune action enregistrée.</Empty> : <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-4 py-3">Date</th><th className="px-4 py-3">Utilisateur</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Cible</th></tr></thead><tbody className="divide-y divide-slate-100">{data.map(item => <tr key={item.id}><td className="px-4 py-3">{new Date(item.createdAt).toLocaleString('fr-FR')}</td><td className="px-4 py-3">{item.actor}</td><td className="px-4 py-3">{item.action}</td><td className="px-4 py-3">{item.target}</td></tr>)}</tbody></table></Panel>}</>;
}

export default function AdminRoutes({ me, onSignOut }: { me: AdminMe; onSignOut: () => void }) {
  const admin = me.role === 'admin';
  const canSales = me.role === 'admin' || me.role === 'sales';
  const canEdit = me.role === 'admin' || me.role === 'editor';
  return <Shell me={me} onSignOut={onSignOut}><Switch>
    <Route path="/admin"><Dashboard /></Route>
    {canSales && <Route path="/admin/prospects"><LeadList /></Route>}
    {canSales && <Route path="/admin/prospects/:id"><LeadDetailPage admin={admin} /></Route>}
    {canEdit && <Route path="/admin/contenus"><ContentList /></Route>}
    {admin && <Route path="/admin/parametres"><SettingsPage /></Route>}
    {admin && <Route path="/admin/utilisateurs"><UsersPage /></Route>}
    {admin && <Route path="/admin/journal"><AuditPage /></Route>}
    <Route><div className="rounded-lg border border-slate-200 bg-white p-8 text-center"><CircleHelp className="mx-auto mb-3 text-[#245BFF]" /><h1 className="text-xl font-semibold">Page indisponible</h1><p className="mt-2 text-sm text-slate-600">Votre rôle ne permet pas d’accéder à cette page.</p><Link className="mt-4 inline-block font-semibold text-[#245BFF]" href="/admin">Retour à la vue d’ensemble</Link></div></Route>
  </Switch></Shell>;
}
