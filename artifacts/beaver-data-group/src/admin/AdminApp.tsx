import { useEffect, useRef, type ReactNode } from 'react';
import { ClerkProvider, Show, SignIn, SignUp, useClerk } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { frFR } from '@clerk/localizations';
import { shadcn } from '@clerk/themes';
import { useQueryClient } from '@tanstack/react-query';
import { Redirect, Route, Switch, useLocation } from 'wouter';
import { useGetAdminMe } from '@workspace/api-client-react';
import { useSeo } from '@/lib/seo';
import AdminRoutes from './AdminRoutes';

const clerkPubKey = publishableKeyFromHost(window.location.hostname, import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const stripBase = (p: string) => (basePath && p.startsWith(basePath) ? p.slice(basePath.length) || '/' : p);

const appearance = {
  theme: shadcn,
  cssLayerName: 'clerk',
  options: { logoPlacement: 'inside' as const, logoLinkUrl: basePath || '/', logoImageUrl: `${window.location.origin}${basePath}/logo.svg` },
  variables: {
    colorPrimary: '#245BFF', colorForeground: '#17212D', colorMutedForeground: '#52606F', colorDanger: '#C22F2F',
    colorBackground: '#FFFFFF', colorInput: '#FFFFFF', colorInputForeground: '#17212D', colorNeutral: '#17212D',
    fontFamily: "'Inter Variable', sans-serif", borderRadius: '0.25rem',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox: 'bg-white rounded-md w-[440px] max-w-full overflow-hidden shadow-2xl',
    card: '!shadow-none !border-0 !bg-transparent !rounded-none',
    footer: '!shadow-none !border-0 !bg-transparent !rounded-none',
    headerTitle: 'text-[#071526]', headerSubtitle: 'text-[#52606F]', formFieldLabel: 'text-[#17212D]',
    footerActionLink: 'text-[#245BFF]', footerActionText: 'text-[#52606F]', dividerText: 'text-[#52606F]',
    logoImage: 'h-10 w-auto',
    formButtonPrimary: { color: '#FFFFFF' },
  },
};

// Override the default wording, which would show the hosting project's internal name.
const localization = {
  ...frFR,
  signIn: { ...frFR.signIn, start: { ...frFR.signIn?.start, title: 'Administration', subtitle: 'Accès réservé à Beaver Data Group' } },
  signUp: { ...frFR.signUp, start: { ...frFR.signUp?.start, title: 'Activer mon accès', subtitle: 'Adresse préalablement autorisée uniquement' } },
};

function Screen({ children }: { children: ReactNode }) {
  return <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-[#071526] px-4 py-10 text-center text-white">{children}</div>;
}

function CacheInvalidator() {
  const { addListener } = useClerk();
  const queryClient = useQueryClient();
  const prev = useRef<string | null | undefined>(undefined);
  useEffect(
    () =>
      addListener(({ user }) => {
        const id = user?.id ?? null;
        if (prev.current !== undefined && prev.current !== id) queryClient.clear();
        prev.current = id;
      }),
    [addListener, queryClient],
  );
  return null;
}

function Gate() {
  const { signOut } = useClerk();
  const { data: me, isLoading, error } = useGetAdminMe();
  const logout = () => void signOut({ redirectUrl: basePath || '/' });
  if (isLoading) return <Screen>Vérification des droits d'accès…</Screen>;
  if (error || !me) {
    return (
      <Screen>
        <h1 className="text-2xl font-semibold">Accès non autorisé</h1>
        <p className="max-w-md text-white/70">Ce compte n'a pas de rôle d'administration. Utilisez une adresse autorisée dont la vérification est terminée.</p>
        <button type="button" onClick={logout} className="bg-[#245BFF] px-5 py-3 font-medium">Se déconnecter</button>
      </Screen>
    );
  }
  return <AdminRoutes me={me} onSignOut={logout} />;
}

export default function AdminApp() {
  const [location, setLocation] = useLocation();
  useSeo('Administration | Beaver Data Group', '', location, true);
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={appearance}
      localization={localization}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      signInFallbackRedirectUrl={`${basePath}/admin`}
      signUpFallbackRedirectUrl={`${basePath}/admin`}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <CacheInvalidator />
      <Switch>
        <Route path="/sign-in/*?">
          <Screen><SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} appearance={{ elements: { footerAction: 'hidden' } }} /></Screen>
        </Route>
        <Route path="/sign-up/*?">
          <Screen><SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /></Screen>
        </Route>
        <Route>
          <Show when="signed-in"><Gate /></Show>
          <Show when="signed-out"><Redirect to="/sign-in" /></Show>
        </Route>
      </Switch>
    </ClerkProvider>
  );
}
