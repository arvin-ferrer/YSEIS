import type { QueryClient } from '@tanstack/react-query';
import type { User } from '@schemas/userSchema';

export type RouterContext = {
  queryClient: QueryClient;
  authUser: User | null;
  getUser: () => Promise<User | null>;
};
