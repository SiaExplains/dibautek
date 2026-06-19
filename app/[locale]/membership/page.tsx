import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';

const freeTier = [
  'Access to all public articles and blog posts',
  'Events calendar and registration',
  'BauTEK newsletter',
  'Community announcements',
];

const premiumTier = [
  'Everything in Free',
  'All courses and workshop enrollments',
  'Priority workshop registration',
  'Full resources library (PDFs, templates, research)',
  'Member directory access',
  'Job board posting rights',
  'Conference session recordings',
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'membership' });
  return { title: t('title') };
}

export default async function MembershipPage() {
  const t = await getTranslations('membership');

  return (
    <div id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold">{t('title')}</h1>
        <p className="mt-4 text-lg text-[var(--color-muted)]">
          Join the BauTEK community. Two tiers, both with real value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-8">
          <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-widest mb-2">
            {t('free')}
          </p>
          <p className="text-4xl font-bold">€0 <span className="text-base font-normal text-[var(--color-muted)]">/ month</span></p>
          <ul className="mt-8 space-y-3">
            {freeTier.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <Check size={16} className="shrink-0 mt-0.5 text-[var(--color-accent-warm)]" />
                {item}
              </li>
            ))}
          </ul>
          <button className="mt-8 w-full py-3 rounded-xl border border-[var(--color-accent)] text-[var(--color-accent)] font-semibold hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-colors">
            {t('joinFree')}
          </button>
        </div>

        <div className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--color-background)] p-8 relative">
          <span className="absolute top-4 end-4 px-3 py-1 rounded-full bg-[var(--color-accent)] text-white text-xs font-semibold">
            Most Popular
          </span>
          <p className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-widest mb-2">
            {t('premium')}
          </p>
          <p className="text-4xl font-bold">
            €9 <span className="text-base font-normal text-[var(--color-muted)]">/ month</span>
          </p>
          <p className="text-sm text-[var(--color-muted)] mt-1">or €89 / year — save 17%</p>
          <ul className="mt-8 space-y-3">
            {premiumTier.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <Check size={16} className="shrink-0 mt-0.5 text-[var(--color-accent-warm)]" />
                {item}
              </li>
            ))}
          </ul>
          <button className="mt-8 w-full py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold hover:bg-sky-700 transition-colors">
            {t('joinPremium')}
          </button>
        </div>
      </div>
    </div>
  );
}
