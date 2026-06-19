import { getTranslations } from 'next-intl/server';
import { getContentFiles } from '@/lib/mdx';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Calendar, MapPin } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'events' });
  return { title: t('title') };
}

export default async function EventsPage() {
  const t = await getTranslations('events');
  const events = getContentFiles('events');

  return (
    <div id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading title={t('title')} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((ev) => (
          <div
            key={ev.slug}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 hover:shadow-md transition-shadow"
          >
            <Badge variant="accent">{ev.frontmatter.type ?? 'event'}</Badge>
            <h2 className="mt-3 font-semibold text-lg leading-snug">{ev.frontmatter.title}</h2>
            <div className="mt-3 space-y-1.5 text-sm text-[var(--color-muted)]">
              {ev.frontmatter.date && (
                <div className="flex items-center gap-2">
                  <Calendar size={13} />
                  {ev.frontmatter.date}
                  {ev.frontmatter.time && ` · ${ev.frontmatter.time}`}
                </div>
              )}
              {ev.frontmatter.location && (
                <div className="flex items-center gap-2">
                  <MapPin size={13} />
                  {ev.frontmatter.location}
                </div>
              )}
              {ev.frontmatter.price && (
                <div className="text-xs">{ev.frontmatter.price}</div>
              )}
            </div>
            <Link
              href={`/events/${ev.slug}`}
              className="mt-5 inline-flex items-center justify-center w-full px-4 py-2 rounded-lg border border-[var(--color-accent)] text-[var(--color-accent)] text-sm font-medium hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-colors"
            >
              {t('register')}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
