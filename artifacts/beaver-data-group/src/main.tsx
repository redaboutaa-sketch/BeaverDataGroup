import { createRoot, hydrateRoot } from 'react-dom/client';
import { QueryClient, hydrate } from '@tanstack/react-query';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false, retry: 1 } },
});
const state = document.getElementById('app-state');
if (state?.textContent) hydrate(queryClient, JSON.parse(state.textContent));

const root = document.getElementById('root')!;
const app = (
  <ErrorBoundary>
    <App queryClient={queryClient} />
  </ErrorBoundary>
);
// Keeps caught errors off reportError(), which would raise the dev overlay.
const options = {
  onCaughtError: (error: unknown, info: { componentStack?: string }) => console.error(error, info.componentStack),
};

if (state) hydrateRoot(root, app, options);
else createRoot(root, options).render(app);
