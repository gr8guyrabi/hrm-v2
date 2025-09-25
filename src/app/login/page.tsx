'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import z from 'zod';
import { ModeToggle } from '@/shared/components/theme-toggler';
import { loginSchema } from '@/shared/validationSchema/authSchema';
import Image from 'next/image';
import { LoginResponse } from '@/shared/types/auth';
import { CustomInput } from '@/features/components/form/CustomInput';
import { Form } from '@/shared/components/ui/form';

type LoginFormInput = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login, isLoggingIn, user } = useAuth();
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();

  const loginForm = useForm<LoginFormInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = loginForm;

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    setLoginError(null); // clear previous errors
    try {
      const response: LoginResponse = (await login(data)) as LoginResponse; // await the Promise from useAuth
      if (response.success) {
        router.push('/dashboard'); // redirect after login
      } else {
        setLoginError(response.message || 'Login failed');
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setLoginError(err.message);
      } else {
        setLoginError('An error occurred during login');
      }
    }
  };

  return (
    <div className="relative min-h-screen flex bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      {/* Mode toggle pinned at top-right */}
      <div className="absolute top-6 right-6">
        <ModeToggle />
      </div>

      {/* Form Section */}
      <div className="flex w-full items-center justify-center p-6">
        <Form {...loginForm}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl space-y-5"
          >
            <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
              Welcome Back 👋
            </h2>
            <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
              Please login to your account
            </p>

            {/* Email */}
            <div>
              <CustomInput
                name="email"
                placeholder="Email"
                type="email"
                className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {/* <input
              type="email"
              placeholder="Email"
              {...register('email')}
              className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )} */}
            </div>

            {/* Password */}
            <div>
              <CustomInput
                name="password"
                placeholder="Password"
                type="password"
                className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {/* <input
                type="password"
                placeholder="Password"
                {...register('password')}
                className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )} */}
              <div className="text-right mt-2">
                <a
                  href="/forgot-password"
                  className="text-sm text-blue-500 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting || isLoggingIn}
              className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md transition disabled:opacity-70"
            >
              {isSubmitting || isLoggingIn ? 'Logging in...' : 'Login'}
            </button>

            {/* Error */}
            {loginError && (
              <p className="text-red-500 text-center text-sm mt-2">
                {loginError}
              </p>
            )}
          </form>
        </Form>
      </div>

      {/* Split layout */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-10">
        <Image
          src="/login-screen.jpg"
          alt="Login illustration"
          width={500}
          height={500}
          className="max-w-md w-full drop-shadow-lg"
        />
      </div>
    </div>
  );
}
