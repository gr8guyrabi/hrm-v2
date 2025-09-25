'use client';
import { ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { ThemeProvider } from './ThemeProvider';
import { store } from '@/store';
import { queryClient } from '@/shared/lib/reactQueryClient';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export default function AppProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          //   enableSystem={false}
          disableTransitionOnChange
          value={{
            light: 'light',
            dark: 'dark',
          }}
        >
          {children}
        </ThemeProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </Provider>
    </QueryClientProvider>
  );
}
