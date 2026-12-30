import { useState, type FormEvent, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link, Redirect, Route, Switch, useLocation } from 'wouter';
import { getGetAdminMeQueryKey, useGetAdminMe } from '@workspace/api-client-react';
import { useSeo } from '@/lib/seo';
import { ChangePassword } from './AccountPage';
import AdminRoutes from './AdminRoutes';
import { authPost } from './auth-client';
import { Btn, Field, Notice } from './ui';

function Screen({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#071526] px-4 py-10">
      <div className="w-full max-w-[440px] rounded-md bg-white p-7 text-[#17212D] shadow-2xl sm:p-9">
        <Link href="/"><img src="/logo.svg" alt="Beaver Data Group, retour au site" className="mb-7 h-10 w-auto" /></Link>
        <h1 className="text-2xl font-semibold tracking-tight text-[#071526]">{title}</h1>
        {subtitle && <p className="mt-2 text-sm leading-relaxed text-[#52606F]">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </main>
  );
}

function useSubmit() {
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);
  const submit = (action: () => Promise<void>) => (e: FormEvent) => {
    e.preventDefault(); setPending(true); setError(null);
    action().catch(setError).finally(() => setPending(false));
  };
  return { error, setError, pending, submit };
}

function SignIn() {
  const qc = useQueryClient();
  const [, setLocation] = useLocation();
  const { error, setError, pending, submit } = useSubmit();
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [code, setCode] = useState('');
  const [step, setStep] = useState<'password' | 'totp' | 'backup'>('password');
  const enter = () => { qc.removeQueries({ queryKey: getGetAdminMeQueryKey() }); setLocation('/admin', { replace: true }); };

  if (step !== 'password') return (
    <Screen title="Vérification" subtitle={step === 'totp' ? 'Saisissez le code affiché par votre application d’authentification.' : 'Saisissez l’un de vos codes de récupération. Il ne pourra plus servir ensuite.'}>
      <form className="space-y-4" onSubmit={submit(async () => { await authPost(step === 'totp' ? '/two-factor/verify-totp' : '/two-factor/verify-backup-code', { code: code.trim() }); enter(); })}>
        <Notice error={error} />
        <Field key={step} label={step === 'totp' ? 'Code à six chiffres' : 'Code de récupération'} value={code} onChange={setCode} autoComplete="one-time-code" inputMode={step === 'totp' ? 'numeric' : undefined} />
        <Btn type="submit" disabled={pending || !code.trim()}>{pending ? 'Vérification…' : 'Continuer'}</Btn>
        <button type="button" className="block text-sm font-medium text-[#245BFF] hover:underline" onClick={() => { setStep(step === 'totp' ? 'backup' : 'totp'); setCode(''); setError(null); }}>{step === 'totp' ? 'Utiliser un code de récupération' : 'Utiliser l’application d’authentification'}</button>
      </form>
    </Screen>
  );
  return (
    <Screen title="Administration" subtitle="Accès réservé à Beaver Data Group.">
      <form className="space-y-4" onSubmit={submit(async () => { const r = await authPost('/sign-in/email', { email, password }); if (r.twoFactorRequired) { setPassword(''); setStep('totp'); } else enter(); })}>
        <Notice error={error} />
        <Field label="Adresse e-mail" type="email" autoComplete="username" value={email} onChange={setEmail} />
        <Field label="Mot de passe" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
        <Btn type="submit" disabled={pending || !email || !password}>{pending ? 'Connexion…' : 'Se connecter'}</Btn>
        <Link href="/mot-de-passe-oublie" className="block text-sm font-medium text-[#245BFF] hover:underline">Mot de passe oublié</Link>
      </form>
    </Screen>
  );
}

function ForgotPassword() {
  const { error, pending, submit } = useSubmit();
  const [email, setEmail] = useState(''), [sent, setSent] = useState(false);
  return (
    <Screen title="Mot de passe oublié" subtitle={sent ? undefined : 'Indiquez votre adresse pour recevoir un lien de réinitialisation.'}>
      {sent ? <p role="status" className="text-sm leading-relaxed">Si un compte existe pour cette adresse, un lien valable une heure vient d’être envoyé. Sans message d’ici quelques minutes, demandez une réinitialisation à un super administrateur.</p> : (
        <form className="space-y-4" onSubmit={submit(async () => { await authPost('/request-password-reset', { email }); setSent(true); })}>
          <Notice error={error} />
          <Field label="Adresse e-mail" type="email" autoComplete="username" value={email} onChange={setEmail} />
          <Btn type="submit" disabled={pending || !email}>Recevoir le lien</Btn>
        </form>
      )}
      <Link href="/connexion" className="mt-5 block text-sm font-medium text-[#245BFF] hover:underline">Retour à la connexion</Link>
    </Screen>
  );
}

function ResetPassword() {
  const { error, pending, submit } = useSubmit();
  const [token] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get('jeton') ?? '');
  const [next, setNext] = useState(''), [again, setAgain] = useState(''), [done, setDone] = useState(false);
  if (done || !token) return (
    <Screen title={done ? 'Mot de passe enregistré' : 'Lien incomplet'} subtitle={done ? 'Vous pouvez maintenant vous connecter.' : 'Ouvrez le lien complet reçu par e-mail, ou demandez-en un nouveau.'}>
      <Link href={done ? '/connexion' : '/mot-de-passe-oublie'} className="text-sm font-semibold text-[#245BFF] hover:underline">{done ? 'Se connecter' : 'Demander un nouveau lien'}</Link>
    </Screen>
  );
  return (
    <Screen title="Nouveau mot de passe" subtitle="12 caractères au minimum. Toutes vos sessions ouvertes seront fermées.">
      <form className="space-y-4" onSubmit={submit(async () => { await authPost('/reset-password', { token, newPassword: next }); window.history.replaceState(null, '', window.location.pathname); setDone(true); })}>
        <Notice error={error} />
        <Field label="Nouveau mot de passe" type="password" autoComplete="new-password" value={next} onChange={setNext} />
        <Field label="Confirmer le mot de passe" type="password" autoComplete="new-password" value={again} onChange={setAgain} />
        {again !== '' && next !== again && <p role="alert" className="text-sm text-red-700">Les deux saisies sont différentes.</p>}
        <Btn type="submit" disabled={pending || next.length < 12 || next !== again}>Enregistrer</Btn>
      </form>
    </Screen>
  );
}

function Gate() {
  const qc = useQueryClient();
  const [, setLocation] = useLocation();
  const { data: me, isLoading, error, refetch } = useGetAdminMe({ query: { queryKey: getGetAdminMeQueryKey(), retry: false, staleTime: 0 } });
  const logout = () => void authPost('/sign-out').catch(() => undefined).then(() => { qc.clear(); setLocation('/connexion', { replace: true }); });
  if (isLoading) return <Screen title="Administration" subtitle="Vérification des droits d’accès…" />;
  if ((error as { status?: number } | null)?.status === 401) return <Redirect to="/connexion" replace />;
  if (!me) return <Screen title="Service indisponible" subtitle="Vos droits d’accès n’ont pas pu être vérifiés."><Btn onClick={() => void refetch()}>Réessayer</Btn></Screen>;
  if (me.mustChangePassword) return (
    <Screen title="Choisissez votre mot de passe" subtitle="Votre mot de passe actuel est temporaire. Remplacez-le pour accéder à l’administration.">
      <ChangePassword onDone={() => void refetch()} />
      <button type="button" onClick={logout} className="mt-5 text-sm font-medium text-[#245BFF] hover:underline">Se déconnecter</button>
    </Screen>
  );
  return <AdminRoutes me={me} onSignOut={logout} />;
}

export default function AdminApp() {
  const [location] = useLocation();
  useSeo('Administration | Beaver Data Group', '', location, true);
  return (
    <Switch>
      <Route path="/connexion" component={SignIn} />
      <Route path="/mot-de-passe-oublie" component={ForgotPassword} />
      <Route path="/reinitialisation" component={ResetPassword} />
      <Route component={Gate} />
    </Switch>
  );
}
