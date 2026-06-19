import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'terms' });
  return { title: t('title') };
}

export default async function TermsPage() {
  const t = await getTranslations('terms');

  return (
    <div id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-3xl font-bold mb-4">{t('title')}</h1>
      <div className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20 mb-8">
        <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
          [LEGAL REVIEW REQUIRED] — This page is a placeholder and must be reviewed by a qualified German lawyer before the site goes live.
        </p>
      </div>
      <div className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed">
        <p>
          By accessing and using the BauTEK e.V. website and its services, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the site.
        </p>
        <p>[LEGAL REVIEW REQUIRED — insert full AGB / Terms of Service]</p>
      </div>
    </div>
  );
}
