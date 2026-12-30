import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Base { label: string; error?: string; hint?: string; optional?: boolean; wide?: boolean }

function Wrap({ id, label, error, hint, optional, wide, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={cn(wide && 'sm:col-span-2')}>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-semibold">{label}{optional && <span className="font-normal text-steel"> (facultatif)</span>}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-steel">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#b01a28]" role="alert">{error}</p>}
    </div>
  );
}
const describe = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export function TextField({ label, error, hint, optional, wide, ...props }: Base & ComponentProps<'input'>) {
  const id = useId();
  return <Wrap {...{ id, label, error, hint, optional, wide }}><input id={id} className="field" aria-invalid={!!error} aria-required={!optional} aria-describedby={describe(id, error, hint)} data-testid={`input-${props.name}`} {...props} /></Wrap>;
}

export function AreaField({ label, error, hint, optional, wide, ...props }: Base & ComponentProps<'textarea'>) {
  const id = useId();
  return <Wrap {...{ id, label, error, hint, optional, wide }}><textarea id={id} rows={6} className="field resize-y" aria-invalid={!!error} aria-required={!optional} aria-describedby={describe(id, error, hint)} data-testid={`input-${props.name}`} {...props} /></Wrap>;
}

export function SelectField({ label, error, hint, optional = true, wide, options, ...props }: Base & ComponentProps<'select'> & { options: (string | { value: string; label: string })[] }) {
  const id = useId();
  return (
    <Wrap {...{ id, label, error, hint, optional, wide }}>
      <select id={id} className="field" aria-invalid={!!error} aria-describedby={describe(id, error, hint)} data-testid={`select-${props.name}`} {...props}>
        <option value="">Choisir</option>
        {options.map((o) => { const v = typeof o === 'string' ? { value: o, label: o } : o; return <option key={v.value} value={v.value}>{v.label}</option>; })}
      </select>
    </Wrap>
  );
}

export function CheckField({ children, error, ...props }: { children: ReactNode; error?: string } & ComponentProps<'input'>) {
  const id = useId();
  return (
    <div>
      <label className="flex items-start gap-3.5 leading-relaxed"><input type="checkbox" className="mt-1 size-5 shrink-0 accent-electric" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} data-testid={`checkbox-${props.name}`} {...props} /><span>{children}</span></label>
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 pl-8 text-sm font-medium text-[#b01a28]">{error}</p>}
    </div>
  );
}

/** Honeypot: hidden from people and assistive technology, filled in only by bots. */
export function Honeypot(props: ComponentProps<'input'>) {
  return <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden"><label>Ne pas remplir<input type="text" tabIndex={-1} autoComplete="off" {...props} /></label></div>;
}
