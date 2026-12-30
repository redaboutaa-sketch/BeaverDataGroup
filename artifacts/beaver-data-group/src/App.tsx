import { lazy, Suspense, type ReactNode } from 'react';
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import PublicSite from '@/site/PublicSite';

// Clerk and the back-office are only downloaded on /admin and /sign-in.
const AdminApp = lazy(() => import('@/admin/AdminApp'));

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function Admin() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AdminApp />
    </Suspense>
  );
}

export default function App({ queryClient, ssrPath }: { queryClient: QueryClient; ssrPath?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath}>
          <RoutedErrorBoundary>
            <Switch>
              <Route path="/admin/*?" component={Admin} />
              <Route path="/sign-in/*?" component={Admin} />
              <Route path="/sign-up/*?" component={Admin} />
              <Route component={PublicSite} />
            </Switch>
          </RoutedErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
