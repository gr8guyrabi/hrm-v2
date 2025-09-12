'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <ThemeWrapper>{children}</ThemeWrapper>
    </NextThemesProvider>
  );
}

// This wrapper avoids mismatches without showing a blank screen
function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // mark as mounted after first render
    setMounted(true);
  }, []);

  if (!mounted || !resolvedTheme) {
    // Show a minimal shell until theme is known
    return <DashboardSkeleton />;
  }

  return <>{children}</>;
}

// ----------------------
// 🦴 Responsive Dashboard Skeleton
// ----------------------
function DashboardSkeleton() {
  return (
    <div className="min-h-screen flex bg-white dark:bg-black transition-colors animate-pulse">
      {/* Sidebar (hidden on mobile) */}
      <div className="hidden md:flex md:flex-col w-64 bg-gray-100 dark:bg-gray-900 p-4 space-y-4">
        <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
        </div>
        <div className="space-y-2 pt-4">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="h-16 bg-gray-50 dark:bg-gray-950 flex items-center px-4 md:px-6 space-x-4">
          {/* Mobile: hamburger */}
          <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded md:hidden"></div>
          {/* Logo / Title */}
          <div className="h-8 w-32 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="ml-auto h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
        </div>

        {/* Content area */}
        <div className="flex-1 p-4 md:p-6 space-y-6">
          {/* Cards row (stacked on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="h-24 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="h-24 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="h-24 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>

          {/* Table (smaller on mobile) */}
          <div className="space-y-2">
            <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/3 md:w-1/4"></div>
            <div className="h-32 md:h-40 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
