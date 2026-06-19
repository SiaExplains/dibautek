import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Hero() {
  const t = useTranslations('home.hero');

  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-[var(--color-background)] dark:from-slate-900 dark:to-[var(--color-background)] -z-10" />
      <div className="max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border)] text-xs font-medium text-[var(--color-muted)] mb-6">
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent-warm)]" />
          German-Iranian Technology & Engineering Association
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-[var(--color-primary)] max-w-4xl">
          {t('headline')}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[var(--color-muted)] max-w-2xl leading-relaxed">
          {t('subheadline')}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            href="/membership"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-[var(--color-accent)] text-white font-semibold text-base hover:bg-sky-700 transition-colors"
          >
            {t('ctaPrimary')}
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border border-[var(--color-border)] font-semibold text-base hover:bg-[var(--color-surface)] transition-colors"
          >
            {t('ctaSecondary')}
          </Link>
        </div>
      </div>
    </section>
  );
}
