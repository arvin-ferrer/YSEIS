import { useQuery } from '@tanstack/react-query';
import { authService } from '../services/authService';
import type { User } from '@schemas/userSchema';

export const useAuthViewModel = () => {
  const query = useQuery<User | null>({
    queryKey: ['auth', 'me'],
    queryFn: authService.getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  return {
    user: query.data ?? null,
    isAuthenticated: !!query.data,
    isAdmin: query.data?.role === 'admin',
    isLoading: query.isLoading,
  };
};
