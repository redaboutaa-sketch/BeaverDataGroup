import { useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { QRCodeSVG } from 'qrcode.react';
import { getGetAdminMeQueryKey, type AdminMe } from '@workspace/api-client-react';
import { authPost, type AuthResult } from './auth-client';
import { Btn, Field, Notice, PageTitle, Panel } from './ui';

function useAction() {
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);
  const run = async (action: () => Promise<void>) => {
    setPending(true); setError(null);
    try { await action(); } catch (err) { setError(err); } finally { setPending(false); }
  };
  return { error, pending, run };
}

export function ChangePassword({ onDone }: { onDone: () => void }) {
  const { error, pending, run } = useAction();
  const [current, setCurrent] = useState(''), [next, setNext] = useState(''), [again, setAgain] = useState('');
  const mismatch = again !== '' && next !== again;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => { await authPost('/change-password', { currentPassword: current, newPassword: next }); setCurrent(''); setNext(''); setAgain(''); onDone(); });
  };
  return (
    <form onSubmit={submit} className="space-y-4 text-left">
      <Notice error={error} />
      <Field label="Mot de passe actuel" type="password" autoComplete="current-password" value={current} onChange={setCurrent} />
      <Field label="Nouveau mot de passe (12 caractères minimum)" type="password" autoComplete="new-password" value={next} onChange={setNext} />
      <Field label="Confirmer le nouveau mot de passe" type="password" autoComplete="new-password" value={again} onChange={setAgain} />
      {mismatch && <p role="alert" className="text-sm text-red-700">Les deux saisies sont différentes.</p>}
      <Btn type="submit" disabled={pending || !current || next.length < 12 || next !== again}>{pending ? 'Enregistrement…' : 'Changer le mot de passe'}</Btn>
    </form>
  );
}

function BackupCodes({ codes }: { codes: string[] }) {
  return (
    <div className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      <p>Codes de récupération, affichés une seule fois. Chacun remplace un code à six chiffres si vous perdez votre téléphone. Conservez-les hors de cet ordinateur.</p>
      <ul data-testid="list-backup-codes" className="mt-3 grid select-all grid-cols-2 gap-2 font-mono">{codes.map((c) => <li key={c} className="rounded bg-white px-2 py-1">{c}</li>)}</ul>
    </div>
  );
}

function TwoFactor({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  const { error, pending, run } = useAction();
  const [password, setPassword] = useState(''), [code, setCode] = useState('');
  const [setup, setSetup] = useState<AuthResult | null>(null);
  const [codes, setCodes] = useState<string[] | null>(null);
  const secret = setup?.totpURI ? new URL(setup.totpURI).searchParams.get('secret') : null;

  if (setup?.totpURI) return (
    <form onSubmit={(e) => { e.preventDefault(); void run(async () => { await authPost('/two-factor/verify-totp', { code: code.trim() }); setCodes(setup.backupCodes ?? []); setSetup(null); setCode(''); setPassword(''); onChange(); }); }}>
      <Notice error={error} />
      <p className="text-sm text-slate-600">Scannez ce code avec votre application d’authentification, puis saisissez le code à six chiffres affiché.</p>
      <div className="my-5 inline-block bg-white p-3"><QRCodeSVG value={setup.totpURI} size={180} title="Code QR de double authentification" /></div>
      <p className="mb-4 break-all text-xs text-slate-500">Saisie manuelle : <code data-testid="text-totp-secret" className="select-all">{secret}</code></p>
      <Field label="Code à six chiffres" value={code} onChange={setCode} inputMode="numeric" autoComplete="one-time-code" maxLength={6} />
      <Btn type="submit" disabled={pending || code.trim().length !== 6}>Activer</Btn>
    </form>
  );
  return (
    <div>
      <Notice error={error} />
      <p className="mb-4 text-sm text-slate-600">État : <strong className={enabled ? 'text-emerald-700' : 'text-amber-700'}>{enabled ? 'active' : 'inactive'}</strong></p>
      <Field label="Votre mot de passe" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
      <div className="mt-4 flex flex-wrap gap-2">
        {enabled ? (
          <>
            <Btn variant="secondary" disabled={pending || !password} onClick={() => void run(async () => { const r = await authPost('/two-factor/generate-backup-codes', { password }); setCodes(r.backupCodes ?? []); setPassword(''); })}>Nouveaux codes de récupération</Btn>
            <Btn variant="danger" disabled={pending || !password} onClick={() => void run(async () => { await authPost('/two-factor/disable', { password }); setCodes(null); setPassword(''); onChange(); })}>Désactiver</Btn>
          </>
        ) : <Btn disabled={pending || !password} onClick={() => void run(async () => setSetup(await authPost('/two-factor/enable', { password })))}>Configurer</Btn>}
      </div>
      {codes && <BackupCodes codes={codes} />}
    </div>
  );
}

export default function AccountPage({ me }: { me: AdminMe }) {
  const qc = useQueryClient();
  const refresh = () => void qc.invalidateQueries({ queryKey: getGetAdminMeQueryKey() });
  const sessions = useAction();
  const [message, setMessage] = useState('');
  return (
    <>
      <PageTitle title="Mon compte" description={me.email} />
      {message && <p role="status" className="mb-4 rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <Panel><h2 className="mb-4 font-semibold">Mot de passe</h2><ChangePassword onDone={() => { setMessage('Mot de passe modifié. Vos autres sessions ont été fermées.'); refresh(); }} /></Panel>
        <Panel><h2 className="mb-4 font-semibold">Double authentification</h2><TwoFactor enabled={me.twoFactorEnabled} onChange={refresh} /></Panel>
        <Panel><h2 className="mb-2 font-semibold">Sessions</h2><p className="mb-4 text-sm text-slate-600">Ferme toutes vos connexions ouvertes sur d’autres appareils.</p><Notice error={sessions.error} /><Btn variant="secondary" disabled={sessions.pending} onClick={() => void sessions.run(async () => { await authPost('/revoke-other-sessions'); setMessage('Vos autres sessions ont été fermées.'); })}>Fermer les autres sessions</Btn></Panel>
      </div>
    </>
  );
}
