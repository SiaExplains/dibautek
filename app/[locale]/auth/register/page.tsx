import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth' });
  return { title: t('register') };
}

export default async function RegisterPage() {
  const t = await getTranslations('auth');

  return (
    <div id="main-content" className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">{t('register')}</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Create your free BauTEK account</p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Full Name</label>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">{t('email')}</label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">{t('password')}</label>
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
            />
          </div>
          <div className="flex items-start gap-2">
            <input type="checkbox" id="terms" required className="mt-0.5" />
            <label htmlFor="terms" className="text-sm text-[var(--color-muted)]">
              I agree to the{' '}
              <Link href="/terms" className="text-[var(--color-accent)] hover:underline">Terms & Conditions</Link>
              {' '}and{' '}
              <Link href="/privacy" className="text-[var(--color-accent)] hover:underline">Privacy Policy</Link>
            </label>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold hover:bg-sky-700 transition-colors"
          >
            {t('register')}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
          {t('hasAccount')}{' '}
          <Link href="/auth/login" className="text-[var(--color-accent)] hover:underline font-medium">
            {t('login')}
          </Link>
        </p>
      </div>
    </div>
  );
}
