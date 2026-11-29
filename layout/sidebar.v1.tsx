"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";

// External packages required by this component or page.
const requiredPackages = [
  "react:^19.2.4"
] as const;

export type SidebarV1Props = {
  sidebar: ReactNode;
  children: ReactNode;
};

// Render a page with the v1 sidebar and its main content area.
export function SidebarV1({ sidebar, children }: SidebarV1Props) {
  const searchParams = useSearchParams();
  const isEmbedded = searchParams.get('embedded') === 'true' && Boolean(searchParams.get('app')?.trim());
  if (isEmbedded) {
    return <main id="main-content" className="relative z-[var(--layer-content)] min-w-0 flex-1 p-6" tabIndex={-1}>{children}</main>;
  }
  return (
    <div className="mx-auto grid min-h-screen w-full max-w-[1440px] grid-cols-1 px-4 pt-[calc(var(--site-header-height)+24px)] md:px-8 lg:grid-cols-[248px_minmax(0,1fr)]">
      {/* If sidebar links need active selection, review ../scripts/activelinkselection.ts before adding that behavior. */}
      <aside
        className="fixed bottom-0 left-[max(0px,calc((100vw-1440px)/2+32px))] top-0 z-[var(--layer-sidebar)] hidden w-[232px] overflow-y-auto overscroll-y-contain border-r border-[hsl(var(--border))] bg-[hsl(var(--background))] pr-4 pt-[calc(var(--site-header-height)+24px)] lg:block"
        aria-label="Sidebar navigation"
      >
        {sidebar}
      </aside>
      <div className="hidden lg:block" aria-hidden="true" />
      <main id="main-content" className="relative z-[var(--layer-content)] min-w-0 md:pl-2" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

// Keep the original component name available to existing consumers.
export const Sidebar = SidebarV1;
