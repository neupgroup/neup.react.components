'use client';

import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { HeaderFullScreenV1, type FullScreenHeaderProfileV1 } from './header.fullScreen.v1';

type HeaderAddSidebarFullScreenV1Props = {
  children: React.ReactNode;
  navigation: React.ReactNode;
  brand: React.ReactNode;
  profileHref: string;
  profile: FullScreenHeaderProfileV1;
};

// Add persistent desktop navigation and a compact mobile menu to the full-screen workspace.
export function HeaderAddSidebarFullScreenV1({ children, navigation, brand, profileHref, profile }: HeaderAddSidebarFullScreenV1Props) {
  const pathname = usePathname();
  const mobileNavigation = (
    <details key={pathname} className="relative md:hidden">
      <summary aria-label="Management menu" className="cursor-pointer list-none rounded-lg p-2 hover:bg-muted"><Menu className="h-5 w-5" /></summary>
      <div className="absolute right-0 top-12 max-h-[calc(100dvh-5rem)] w-72 overflow-y-auto rounded-lg border bg-background px-4 shadow-lg">{navigation}</div>
    </details>
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <HeaderFullScreenV1 brand={brand} profileHref={profileHref} profile={profile} actions={mobileNavigation} />
      <aside className="manage-sidebar-scrollbar fixed bottom-0 left-0 top-16 z-40 hidden w-64 overflow-y-auto border-r bg-background px-4 md:block" aria-label="Management navigation">{navigation}</aside>
      <main id="main-content" className="management-content min-h-screen w-full pb-8 pt-20 md:ml-64 md:w-[calc(100%-16rem)] md:pt-16" tabIndex={-1}>
        <div className="mx-auto w-full max-w-5xl px-4 pt-4 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
