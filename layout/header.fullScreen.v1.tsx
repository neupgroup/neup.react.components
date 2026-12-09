'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

export type FullScreenHeaderProfileV1 = {
  displayName: string | null;
  displayImage: string | null;
  neupId: string | null;
};

type HeaderFullScreenV1Props = {
  manageHref: string;
  profile: FullScreenHeaderProfileV1;
  actions?: ReactNode;
};

// Render the shared fixed header used by full-screen workspace layouts.
export function HeaderFullScreenV1({ manageHref, profile, actions }: HeaderFullScreenV1Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-4 shadow-lg md:px-6">
      <Link href={manageHref} className="flex min-w-0 items-center gap-2">
        <Image src="https://cdn.neupgroup.com/neupestate/logo.png" alt="Neup.Estate" width={32} height={32} unoptimized />
        <span className="font-headline text-lg font-bold">Management</span>
      </Link>
      {actions}
      <Link href={profile.neupId?.trim() ? `/@${encodeURIComponent(profile.neupId.trim())}` : '/profile'} className="ml-auto flex min-w-0 items-center gap-3 rounded-full px-2 py-1 text-left hover:bg-muted" aria-label="Open profile">
        <span className="min-w-0">
          <span className="block max-w-40 truncate text-sm font-medium">{profile.displayName ?? 'User'}</span>
          {profile.neupId?.trim() && <span className="block max-w-40 truncate text-xs text-muted-foreground">@{profile.neupId.trim()}</span>}
        </span>
        {profile.displayImage ? <Image src={profile.displayImage} alt="" width={36} height={36} unoptimized className="h-9 w-9 shrink-0 rounded-full object-cover" /> : <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">{(profile.displayName ?? 'U').slice(0, 1).toUpperCase()}</span>}
      </Link>
    </header>
  );
}
