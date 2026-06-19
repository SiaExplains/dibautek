import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function FinalCTA() {
  const t = useTranslations('home.finalCta');

  return (
    <section className="py-20 px-4 bg-[var(--color-primary)] text-[var(--color-background)] dark:bg-[var(--color-surface)]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">{t('headline')}</h2>
        <p className="mt-4 text-lg opacity-80">
          Join 320+ engineers, architects, and researchers building the future together.
        </p>
        <Link
          href="/membership"
          className="mt-8 inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-[var(--color-accent)] text-white font-semibold text-lg hover:bg-sky-600 transition-colors"
        >
          {t('cta')}
        </Link>
      </div>
    </section>
  );
}
