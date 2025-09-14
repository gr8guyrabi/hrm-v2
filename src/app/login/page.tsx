'use client';

import { useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { LoginResponse } from '@/features/auth/services/authServices';

export default function LoginPage() {
  const { login, isLoggingIn, loginError } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(form, {
      onSuccess: (res: LoginResponse) => {
        if (res?.success) router.push('/dashboard');
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-10 space-y-4">
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="border p-2 w-full"
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="border p-2 w-full"
      />
      <button
        type="submit"
        disabled={isLoggingIn}
        className="bg-blue-500 text-white p-2 w-full"
      >
        {isLoggingIn ? 'Logging in...' : 'Login'}
      </button>
      {loginError && <p className="text-red-500">Login failed</p>}
    </form>
  );
}
