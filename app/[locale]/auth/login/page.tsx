import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth' });
  return { title: t('login') };
}

export default async function LoginPage() {
  const t = await getTranslations('auth');

  return (
    <div id="main-content" className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">{t('login')}</h1>
        </div>

        <form className="space-y-4">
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
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium">{t('password')}</label>
              <Link href="/auth/forgot-password" className="text-xs text-[var(--color-accent)] hover:underline">
                {t('forgotPassword')}
              </Link>
            </div>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold hover:bg-sky-700 transition-colors"
          >
            {t('login')}
          </button>
        </form>

        <div className="mt-6 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--color-border)]" />
          </div>
          <div className="relative flex justify-center text-xs text-[var(--color-muted)]">
            <span className="bg-[var(--color-background)] px-3">or</span>
          </div>
        </div>

        <button className="mt-4 w-full py-2.5 rounded-xl border border-[var(--color-border)] text-sm font-medium hover:bg-[var(--color-surface)] transition-colors flex items-center justify-center gap-2">
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
          {t('noAccount')}{' '}
          <Link href="/auth/register" className="text-[var(--color-accent)] hover:underline font-medium">
            {t('register')}
          </Link>
        </p>
      </div>
    </div>
  );
}
