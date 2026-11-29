'use client';

import * as React from 'react';
import { cn } from '@neup/core/utils';
import { buttonVariants, type ButtonStyleProps } from '@neup/components/styles/button';
import { Link } from '@neup/components/ui/link';

// External packages required by this component or page.
const requiredPackages = [
  "react:^19.2.4"
] as const;

export type NavLinkProps = React.ComponentPropsWithoutRef<typeof Link> & ButtonStyleProps & { active?: boolean };

export function NavLink({ active = false, className, variant = 'tertiary', ...props }: NavLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        buttonVariants({ type: 'ghost', variant, alignment: 'left', className }),
        'text-muted-foreground transition-colors duration-600 hover:text-primary-hover active:text-primary-active',
        active && 'bg-primary/20 text-primary hover:bg-primary/25 hover:text-primary-hover active:bg-primary/30 active:text-primary-active',
      )}
      aria-current={active ? 'page' : undefined}
    />
  );
}
