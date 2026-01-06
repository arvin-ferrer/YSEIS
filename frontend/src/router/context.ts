import type { QueryClient } from '@tanstack/react-query';
import type { User } from '@schemas/userSchema';

export type RouterContext = {
  queryClient: QueryClient;
  authUser: User | null;
  getUser: () => Promise<User | null>;
};

// Create a default context object
export const defaultRouterContext: RouterContext = {
  queryClient: undefined! as QueryClient, // Will be provided at runtime
  authUser: null,
  getUser: () => Promise.resolve(null),
};
