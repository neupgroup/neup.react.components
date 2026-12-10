'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Userbar } from '@neup/components/elements/userbar';

export type FullScreenHeaderProfileV1 = {
  displayName: string | null;
  displayImage: string | null;
  neupId: string | null;
};

type HeaderFullScreenV1Props = {
  brand: ReactNode;
  profileHref: string;
  profile: FullScreenHeaderProfileV1;
  actions?: ReactNode;
};

// Render the shared fixed header with app-provided branding and profile navigation.
export function HeaderFullScreenV1({ brand, profileHref, profile, actions }: HeaderFullScreenV1Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-4 shadow-lg md:px-6">
      {brand}
      {actions}
      <Link href={profileHref} className="ml-auto block" aria-label="Open profile">
        <Userbar
          displayName={profile.displayName ?? 'User'}
          displayImage={profile.displayImage}
          neupid={profile.neupId?.trim().replace(/^@/, '') ?? ''}
          alignment="right"
        />
      </Link>
    </header>
  );
}
