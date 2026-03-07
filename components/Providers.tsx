'use client';

import { SidebarProvider } from '@/lib/context/SidebarContext';
import { NotificationProvider } from '@/lib/context/NotificationContext';
import { ThemeProvider } from '@/components/ThemeProvider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <NotificationProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </NotificationProvider>
    </SidebarProvider>
  );
}
