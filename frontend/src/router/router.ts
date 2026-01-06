// src/router/router.ts
import { createRouter } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen.ts';
import { queryClient } from '../lib/queryClient.ts';
import { queryOptions } from '@tanstack/react-query';
import { authService } from '../features/auth/services/authService.ts';
import { AxiosError } from 'axios';
import type { RouterContext } from './context.ts';
// Don't import RouterContext

export const userQueryKey = 'auth-user';

export const userQueryConfig = queryOptions({
  queryKey: [userQueryKey],
  queryFn: async ({ signal }) => {
    try {
      return await authService.getCurrentUser({ signal });
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 401) {
        return null;
      }
      throw error;
    }
  },
  staleTime: Infinity,
});

// Let TypeScript infer the type automatically
export const router = createRouter({
  routeTree,
  context: {
    queryClient,
    authUser: null,
    getUser: () => queryClient.ensureQueryData(userQueryConfig),
  } as RouterContext,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
});

// Export the inferred type if needed
export type InferredRouterContext = (typeof router)['options']['context'];

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
