import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const useAuth = () => {
  const queryClient = useQueryClient();

  // Fetch user
  const { data: user, isLoading: isUserLoading } = useQuery(
    ['user'],
    async () => {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      return data.success ? data.data : null;
    }
    // {
    //   staleTime: 1000 * 60 * 5,
    // }
  );

  // Login
  const loginMutation = useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      }).then((res) => res.json()),
    onSuccess: () => queryClient.invalidateQueries(['user']),
  });

  // Logout
  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    queryClient.setQueryData(['user'], null);
  };

  return {
    user,
    isUserLoading,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isLoading,
    loginError: loginMutation.error,
    logout,
  };
};
