import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { BookOpen, Calendar, Bookmark } from 'lucide-react';

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const session = await auth();
  const { locale } = await params;

  if (!session) redirect(`/${locale}/auth/login`);

  const user = session.user as {
    name?: string | null;
    email?: string | null;
    membershipTier?: string;
  };

  const tier = user.membershipTier ?? 'free';

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-[var(--color-muted)]">Welcome back</p>
        <h1 className="text-2xl font-bold mt-1">{user.name ?? user.email}</h1>
        <div className="mt-2">
          <Badge variant={tier === 'premium' ? 'premium' : 'default'}>
            {tier === 'premium' ? 'Premium Member' : 'Free Member'}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          { icon: BookOpen, label: 'Enrolled Courses', value: 0 },
          { icon: Calendar, label: 'Upcoming Events', value: 0 },
          { icon: Bookmark, label: 'Saved Items', value: 0 },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <Icon size={18} className="text-[var(--color-accent)] mb-3" />
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-[var(--color-muted)] mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {tier !== 'premium' && (
        <div className="p-6 rounded-xl bg-gradient-to-r from-sky-50 to-emerald-50 dark:from-sky-900/20 dark:to-emerald-900/20 border border-[var(--color-border)]">
          <p className="font-semibold text-sm text-[var(--color-accent-warm)] mb-1">Upgrade to Premium</p>
          <p className="text-sm text-[var(--color-muted)] mb-4">
            Get unlimited course access, workshop priority, the full resources library, and more — for €9/month.
          </p>
          <a
            href={`/${locale}/membership`}
            className="inline-flex items-center px-5 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-sky-700 transition-colors"
          >
            View Plans
          </a>
        </div>
      )}
    </div>
  );
}
