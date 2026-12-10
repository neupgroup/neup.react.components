import { cn } from '@neup/core/utils'

// External packages required by this component or page.
const requiredPackages = [] as const;

export type buttonType = 'solid' | 'tinted' | 'outlined' | 'ghost'
export type buttonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'danger' | 'informative' | 'success'
export type size = 'default' | 'sm' | 'lg' | 'icon'
export type alignment = 'left' | 'right' | 'center'

export interface ButtonStyleProps {
  type?: buttonType;
  variant?: buttonVariant;
  size?: size;
  alignment?: alignment;
  className?: string;
}

const styles: Record<buttonType, Record<buttonVariant, string>> = {
  solid: {
    primary: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-press',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-press',
    tertiary: 'bg-muted text-foreground hover:bg-muted/80 active:bg-muted/70',
    warning: 'bg-warning text-warning-foreground hover:bg-warning-hover active:bg-warning-press',
    danger: 'bg-danger text-danger-foreground hover:bg-danger-hover active:bg-danger-press',
    informative: 'bg-informatic text-informatic-foreground hover:bg-informatic-hover active:bg-informatic-press',
    success: 'bg-success text-success-foreground hover:bg-success-hover active:bg-success-press',
  },
  tinted: {
    primary: 'border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 active:bg-primary/15',
    secondary: 'border border-secondary/20 bg-secondary/5 text-secondary hover:bg-secondary/10 active:bg-secondary/15',
    tertiary: 'border border-muted bg-muted/40 text-foreground hover:bg-muted/60 active:bg-muted/80',
    warning: 'border border-warning/20 bg-warning/5 text-warning hover:bg-warning/10 active:bg-warning/15',
    danger: 'border border-danger/20 bg-danger/5 text-danger hover:bg-danger/10 active:bg-danger/15',
    informative: 'border border-informatic/20 bg-informatic/5 text-informatic hover:bg-informatic/10 active:bg-informatic/15',
    success: 'border border-success/20 bg-success/5 text-success hover:bg-success/10 active:bg-success/15',
  },
  outlined: {
    primary: 'border border-primary bg-transparent text-primary hover:bg-primary/10 active:bg-primary/20',
    secondary: 'border border-secondary bg-transparent text-secondary hover:bg-secondary/10 active:bg-secondary/20',
    tertiary: 'border border-muted-foreground bg-transparent text-muted-foreground hover:bg-muted/40 active:bg-muted/60',
    warning: 'border border-warning bg-transparent text-warning hover:bg-warning/10 active:bg-warning/20',
    danger: 'border border-danger bg-transparent text-danger hover:bg-danger/10 active:bg-danger/20',
    informative: 'border border-informatic bg-transparent text-informatic hover:bg-informatic/10 active:bg-informatic/20',
    success: 'border border-success bg-transparent text-success hover:bg-success/10 active:bg-success/20',
  },
  ghost: {
    primary: 'border border-transparent bg-transparent text-primary hover:bg-primary/10 active:bg-primary/20',
    secondary: 'border border-transparent bg-transparent text-secondary hover:bg-secondary/10 active:bg-secondary/20',
    tertiary: 'border border-transparent bg-transparent text-muted-foreground hover:bg-muted/60 active:bg-muted',
    warning: 'border border-transparent bg-transparent text-warning hover:bg-warning/10 active:bg-warning/20',
    danger: 'border border-transparent bg-transparent text-danger hover:bg-danger/10 active:bg-danger/20',
    informative: 'border border-transparent bg-transparent text-informatic hover:bg-informatic/10 active:bg-informatic/20',
    success: 'border border-transparent bg-transparent text-success hover:bg-success/10 active:bg-success/20',
  },
}

const sizes: Record<size, string> = { default: 'h-10 px-4 py-2', sm: 'h-9 rounded-md px-3', lg: 'h-11 rounded-md px-8', icon: 'h-10 w-10' }
const alignments: Record<alignment, string> = { left: 'justify-start', center: 'justify-center', right: 'justify-end' }

// Build the common interaction, color, and sizing classes for buttons and button links.
export function buttonVariants({ type = 'solid', variant = 'primary', size = 'default', alignment = 'center', className }: ButtonStyleProps = {}) {
  // Keep invalid runtime props from crashing rendering when callers bypass TypeScript.
  const styleType = styles[type] ? type : 'solid'
  const styleVariant = styles[styleType][variant] ? variant : 'primary'
  const buttonSize = sizes[size] ? size : 'default'
  const buttonAlignment = alignments[alignment] ? alignment : 'center'
  return cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    styles[styleType][styleVariant],
    sizes[buttonSize],
    alignments[buttonAlignment],
    className,
  )
}
