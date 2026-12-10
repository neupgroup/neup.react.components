# Full-screen header and sidebar layouts

Use these layouts for a full-height application workspace with a fixed header,
optional desktop sidebar, and a scrollable page content area. They are separate
from the smaller composable `HeaderV1`, `SidebarV1`, and `HeaderAddSidebarV1`
primitives documented in `guide.md`.

## Choose a variant

| File | Export | Use |
| --- | --- | --- |
| `header.fullScreen.v1.tsx` | `HeaderFullScreenV1` | Header surface only. Pair it with a page frame that owns its own main content region. |
| `header.addSidebar.fullScreen.v1.tsx` | `HeaderAddSidebarFullScreenV1` | Complete full-screen shell with header, mobile navigation menu, fixed desktop sidebar, and content frame. |

## Full-screen header

`HeaderFullScreenV1` renders a fixed 4rem header with app-provided branding, a
user profile, and an optional `actions` slot. It does not render a page frame
or sidebar. Pass `brand` as a rendered React node containing the app's logo,
name, and home link, and pass `profileHref` as the app's profile destination.
The `profile` object takes `displayName`, `displayImage`, and `neupId`; each
profile value may be `null`. `actions` accepts a rendered React node and is
placed between the brand and profile control.

```tsx
import { HeaderFullScreenV1 } from '@neup/components/layout/header.fullScreen.v1';

// Render the fixed header with branding supplied by the app.
export function FullScreenPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeaderFullScreenV1
        brand={<a href="/workspace" className="font-bold">My App</a>}
        profileHref="/account/profile"
        profile={{ displayName: 'Demo User', displayImage: null, neupId: 'demo' }}
      />
      <main className="min-h-screen pt-16">{children}</main>
    </div>
  );
}
```

The caller owns content spacing below the fixed header. Use `pt-16` or an
appropriate equivalent so page content does not begin underneath it.

## Full-screen header with sidebar

`HeaderAddSidebarFullScreenV1` owns the complete shell. It accepts:

- `children`: page content rendered in the main content area.
- `navigation`: rendered navigation content shown in the desktop sidebar and
  mobile menu.
- `brand`: rendered app logo/name/link supplied by the application.
- `profileHref`: destination for the profile control, supplied by the application.
- `profile`: the same nullable profile values used by `HeaderFullScreenV1`.

```tsx
'use client';

import Link from 'next/link';
import { HeaderAddSidebarFullScreenV1 } from '@neup/components/layout/header.addSidebar.fullScreen.v1';

// Render workspace navigation inside the responsive full-screen shell.
export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const navigation = (
    <nav aria-label="Workspace" className="space-y-1 py-4">
      <Link className="block rounded-lg px-3 py-2 hover:bg-muted" href="/workspace">Home</Link>
      <Link className="block rounded-lg px-3 py-2 hover:bg-muted" href="/workspace/settings">Settings</Link>
    </nav>
  );

  return (
    <HeaderAddSidebarFullScreenV1
      brand={<Link href="/workspace" className="font-bold">My App</Link>}
      profileHref="/account/profile"
      profile={{ displayName: 'Demo User', displayImage: null, neupId: 'demo' }}
      navigation={navigation}
    >
      {children}
    </HeaderAddSidebarFullScreenV1>
  );
}
```

The sidebar is fixed on desktop at widths `md` and above. On smaller screens,
the header displays a menu button that opens the same navigation in a scrollable
popover. The content frame reserves header space and shifts right by 16rem on
desktop. Its inner content uses a centered `max-w-5xl` width; provide a wrapper
or override styles in the page content when a different width is needed.

## Next.js usage

Place the shell in a route `layout.tsx` so nested pages share the same header
and sidebar. Load credentials, profile data, and permissions in the server
layout, then pass serializable profile values and rendered navigation to a
client shell. Keep the navigation and shell in a client module when its links
need pathname-aware active state or interactive behavior.

The components use Tailwind utility classes. This repository's Tailwind config
scans `@neup/components/**/*.{js,ts,jsx,tsx,mdx}`, so styles in these component
files are included in the generated stylesheet.
