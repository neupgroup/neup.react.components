'use client';

import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { buttonVariants, type ButtonStyleProps } from '@neup/components/styles/button';
import { Link } from './link';

// External packages required by this component or page.
const requiredPackages = [
  "react:^19.2.4"
] as const;

type LinkButtonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'type'> & {
  href?: string;
  takesTo?: string;
  backsTo?: string;
  backs?: string;
  children?: ReactNode;
  preIcon?: ReactNode;
  postIcon?: ReactNode;
} & ButtonStyleProps;

export function LinkButton({ className, type = 'solid', variant = 'primary', size = 'default', alignment = 'center', preIcon, postIcon, children, ...props }: LinkButtonProps) {
  return <Link {...props} className={buttonVariants({ type, variant, size, alignment, className: `pointer-events-auto cursor-pointer ${className ?? ''}` })}>
    {preIcon}
    {children}
    {postIcon}
  </Link>;
}
