import { apiClient } from '@/lib/apiClient';
import { queryClient } from '@/lib/queryClient';
import { type User } from '@schemas/userSchema';
import { router, userQueryKey } from '@/router/router';
import type { AxiosRequestConfig } from 'axios';

export const authService = {
  async register(user: User) {
    await apiClient.post('/auth/register', user);
  },

  async login(credentials: { email: string; password: string }) {
    await apiClient.post('/auth/login', credentials);
  },

  async logout() {
    await queryClient.invalidateQueries({ queryKey: [userQueryKey] });
    router.invalidate();
    await apiClient.post('/auth/logout');
  },

  async getCurrentUser(config?: AxiosRequestConfig): Promise<User | null> {
    const { data } = await apiClient.get('/users/me', config);

    return data;
  },
};
