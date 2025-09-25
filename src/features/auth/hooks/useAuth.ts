import { LoginCredentials, User } from '@/shared/types/auth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const useAuth = () => {
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    refetch,
  } = useQuery<User | null>({
    queryKey: ['user'],
    queryFn: async () => {
      const res = await fetch('/api/auth/verify');
      const json = await res.json();
      return json.success ? json.data : null;
    },
    staleTime: 1000 * 60 * 5, // cache 5 minutes
    retry: false,
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        // Update user in cache
        queryClient.setQueryData(['user'], data.data);
      }
    },
    onError: (err) => console.error(err),
  });

  // Wrap login so it can be awaited
  const login = (credentials: LoginCredentials) =>
    new Promise((resolve, reject) => {
      loginMutation.mutate(credentials, {
        onSuccess: (data) => resolve(data),
        onError: (err) => reject(err),
      });
    });

  // Logout
  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    queryClient.setQueryData(['user'], null);
  };

  return {
    user,
    isLoading,
    refetch,
    login, // awaitable login function
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,
    logout,
  };
};
