import { Link } from '@/i18n/navigation';

interface PremiumGateProps {
  children: React.ReactNode;
  isPremium: boolean;
  locale: string;
}

export function PremiumGate({ children, isPremium, locale }: PremiumGateProps) {
  if (isPremium) return <>{children}</>;

  return (
    <div className="relative">
      <div className="blur-sm pointer-events-none select-none opacity-50 max-h-40 overflow-hidden">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[var(--color-background)] to-transparent">
        <div className="text-center p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-lg max-w-sm">
          <p className="text-sm font-semibold text-[var(--color-accent-warm)] mb-1">Premium Content</p>
          <h3 className="text-lg font-bold mb-2">Upgrade to access this</h3>
          <p className="text-sm text-[var(--color-muted)] mb-4">
            Become a Premium member to unlock all courses, workshops, and the resources library.
          </p>
          <Link
            href="/membership"
            className="inline-flex items-center justify-center px-5 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-sky-700 transition-colors"
          >
            View Membership Plans
          </Link>
        </div>
      </div>
    </div>
  );
}
