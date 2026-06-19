import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function ForgotPasswordPage() {
  const t = await getTranslations('auth');

  return (
    <div id="main-content" className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-2">{t('forgotPassword')}</h1>
        <p className="text-sm text-[var(--color-muted)] text-center mb-8">
          Enter your email and we'll send a reset link.
        </p>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">{t('email')}</label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold hover:bg-sky-700 transition-colors"
          >
            Send Reset Link
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
          <Link href="/auth/login" className="text-[var(--color-accent)] hover:underline">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
