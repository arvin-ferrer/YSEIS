import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import AutoLogoutProvider from './features/auth/components/AutoLogoutProvider';
import { useAuthViewModel } from './features/auth/viewmodels/useAuthViewModel';
import { router, userQueryConfig } from './router/router';
import type { RouterContext } from './router/context';

function AppRouter() {
  const auth = useAuthViewModel();

  if (auth.isLoading) {
    return null; // or <Spinner />
  }

  return (
    <RouterProvider
      router={router}
      context={
        {
          queryClient,
          authUser: auth.user,
          getUser: () => queryClient.ensureQueryData(userQueryConfig),
        } as RouterContext
      }
    />
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AutoLogoutProvider>
        <AppRouter />
      </AutoLogoutProvider>
    </QueryClientProvider>
  </StrictMode>
);

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
