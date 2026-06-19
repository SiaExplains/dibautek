import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'accent' | 'premium' | 'success' | 'muted';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[var(--color-surface)] text-[var(--color-primary)]',
  accent: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300',
  premium: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  muted: 'bg-[var(--color-border)] text-[var(--color-muted)]',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
