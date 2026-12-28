import type { ReactNode } from 'react';

import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteHeader } from '../components/layout/SiteHeader';

/** Shared website chrome: sticky header, page content and editorial footer. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-background text-foreground"
    >
      <SiteHeader />
      <main className="mx-auto w-full max-w-[88rem] flex-1 px-5 sm:px-8 lg:px-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
