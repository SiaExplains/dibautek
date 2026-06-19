'use client';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { key: 'insights', href: '/insights' },
  { key: 'events', href: '/events' },
  { key: 'workshops', href: '/workshops' },
  { key: 'courses', href: '/courses' },
  { key: 'projects', href: '/projects' },
  { key: 'membership', href: '/membership' },
] as const;

export default function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[var(--color-background)]/95 backdrop-blur border-b border-[var(--color-border)] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 bg-[var(--color-accent)] text-white px-4 py-2 rounded z-50"
      >
        Skip to content
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span className="text-[var(--color-accent)]">Bau</span>
            <span>TEK e.V.</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[var(--color-surface)] ${
                  pathname === href
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-primary)]'
                }`}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-colors"
            >
              {t('login')}
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-accent)] text-white hover:bg-sky-700 transition-colors"
            >
              {t('register')}
            </Link>
          </div>

          <button
            className="lg:hidden p-2 rounded-md hover:bg-[var(--color-surface)]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 py-4 space-y-1">
          {navLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium hover:bg-[var(--color-surface)] transition-colors"
            >
              {t(key)}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <Link
              href="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="block text-center px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm font-medium hover:bg-[var(--color-surface)]"
            >
              {t('login')}
            </Link>
            <Link
              href="/auth/register"
              onClick={() => setMobileOpen(false)}
              className="block text-center px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-sky-700"
            >
              {t('register')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
