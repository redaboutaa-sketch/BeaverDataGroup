import type { ReactNode } from 'react';

export const ROLE_LABELS: Record<string, string> = { super_admin: 'Super administrateur', admin: 'Administrateur', editor: 'Éditeur' };

export function errorMessage(error: unknown) {
  const err = error as { data?: { error?: string }; message?: string };
  return err?.data?.error || err?.message || 'Une erreur est survenue. Réessayez.';
}
export function Notice({ error }: { error: unknown }) {
  return error ? <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{errorMessage(error)}</div> : null;
}
export function Loading() { return <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500" role="status">Chargement des données…</div>; }
export function Empty({ children }: { children: ReactNode }) { return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">{children}</div>; }
export function PageTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight text-[#071526]">{title}</h1>{description && <p className="mt-1 text-sm text-slate-600">{description}</p>}</div>{action}</div>;
}
export function Btn({ children, onClick, type = 'button', variant = 'primary', disabled = false }: { children: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; variant?: 'primary' | 'secondary' | 'danger'; disabled?: boolean }) {
  const color = variant === 'primary' ? 'bg-[#245BFF] text-white hover:bg-[#1949d8]' : variant === 'danger' ? 'border border-red-200 bg-white text-red-700 hover:bg-red-50' : 'border border-slate-300 bg-white text-[#17212D] hover:bg-slate-50';
  return <button data-testid="button-action" type={type} disabled={disabled} onClick={onClick} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${color}`}>{children}</button>;
}
export function Field({ label, value, onChange, type = 'text', placeholder, maxLength, multiline = false, autoComplete, inputMode }: { label: string; value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string; maxLength?: number; multiline?: boolean; autoComplete?: string; inputMode?: 'numeric' }) {
  const cls = 'mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#17212D] outline-none focus:border-[#245BFF] focus:ring-2 focus:ring-blue-100';
  return <label className="block text-sm font-medium text-[#17212D]">{label}{multiline ? <textarea className={cls} rows={4} value={value} onChange={e => onChange(e.target.value)} maxLength={maxLength} placeholder={placeholder} /> : <input className={cls} type={type} autoComplete={autoComplete} inputMode={inputMode} value={value} onChange={e => onChange(e.target.value)} maxLength={maxLength} placeholder={placeholder} />}{maxLength !== undefined && <span className="mt-1 block text-right text-xs font-normal text-slate-500">{String(value).length}/{maxLength}</span>}</label>;
}
export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return <label className="block text-sm font-medium text-[#17212D]">{label}<select className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#245BFF] focus:ring-2 focus:ring-blue-100" value={value} onChange={e => onChange(e.target.value)}>{options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select></label>;
}
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</section>; }

