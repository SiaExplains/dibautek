import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { Link } from '@/i18n/navigation';

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const session = await auth();
  const { locale } = await params;

  if (!session) {
    redirect(`/${locale}/auth/login`);
  }

  const navItems = [
    { label: 'Overview', href: '/dashboard' },
    { label: 'My Courses', href: '/dashboard/courses' },
    { label: 'My Events', href: '/dashboard/events' },
    { label: 'Saved Content', href: '/dashboard/saved' },
    { label: 'Membership', href: '/dashboard/membership' },
    { label: 'Profile', href: '/dashboard/profile' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex gap-8">
        <aside className="hidden md:block w-52 shrink-0">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href as '/'}
                className="block px-3 py-2 rounded-lg text-sm hover:bg-[var(--color-surface)] transition-colors text-[var(--color-muted)] hover:text-[var(--color-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 min-w-0" id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}
