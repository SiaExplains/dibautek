import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import { notFound } from 'next/navigation';
import { locales, localeDir } from '@/i18n/config';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CookieBanner from '@/components/layout/CookieBanner';
import '@fontsource-variable/vazirmatn';
import '../globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.hero' });
  return {
    title: {
      template: '%s | BauTEK e.V.',
      default: 'BauTEK e.V. — German-Iranian Technology & Engineering',
    },
    description: t('subheadline'),
    openGraph: {
      siteName: 'BauTEK e.V.',
      locale,
    },
    alternates: {
      canonical: `https://bautek.de/${locale}`,
      languages: {
        en: 'https://bautek.de/en',
        de: 'https://bautek.de/de',
        fa: 'https://bautek.de/fa',
      },
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as 'en' | 'de' | 'fa')) {
    notFound();
  }

  const messages = await getMessages();
  const dir = localeDir[locale as 'en' | 'de' | 'fa'];

  const fontClass = `${inter.variable} ${locale === 'fa' ? 'font-vazirmatn' : 'font-inter'}`;

  return (
    <html
      lang={locale}
      dir={dir}
      className={fontClass}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col font-sans bg-[var(--color-background)] text-[var(--color-primary)]">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieBanner />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
