import { getTranslations } from 'next-intl/server';
import Hero from '@/components/home/Hero';
import MissionStrip from '@/components/home/MissionStrip';
import StatsBar from '@/components/home/StatsBar';
import InsightsPreview from '@/components/home/InsightsPreview';
import EventsPreview from '@/components/home/EventsPreview';
import FinalCTA from '@/components/home/FinalCTA';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.hero' });
  return {
    title: 'BauTEK e.V. — German-Iranian Technology & Engineering',
    description: t('subheadline'),
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div id="main-content">
      <Hero />
      <MissionStrip />
      <StatsBar />
      <InsightsPreview locale={locale} />
      <EventsPreview />
      <FinalCTA />
    </div>
  );
}
