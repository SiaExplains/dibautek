import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getContentFiles } from '@/lib/mdx';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

export default function EventsPreview() {
  const t = useTranslations('events');
  const events = getContentFiles('events').slice(0, 3);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <SectionHeading title={t('upcoming')} />
          <Link
            href="/events"
            className="hidden sm:flex items-center gap-1 text-sm text-[var(--color-accent)] hover:underline font-medium"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.length === 0 ? (
            <p className="text-[var(--color-muted)]">No upcoming events.</p>
          ) : (
            events.map((ev) => (
              <div
                key={ev.slug}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 hover:shadow-md transition-shadow"
              >
                <Badge variant="accent">{ev.frontmatter.type ?? 'event'}</Badge>
                <h3 className="mt-3 font-semibold leading-snug">{ev.frontmatter.title}</h3>
                <div className="mt-3 space-y-1.5 text-sm text-[var(--color-muted)]">
                  {ev.frontmatter.date && (
                    <div className="flex items-center gap-2">
                      <Calendar size={13} />
                      {ev.frontmatter.date}
                    </div>
                  )}
                  {ev.frontmatter.location && (
                    <div className="flex items-center gap-2">
                      <MapPin size={13} />
                      {ev.frontmatter.location}
                    </div>
                  )}
                </div>
                <Link
                  href={`/events/${ev.slug}`}
                  className="mt-4 inline-flex items-center text-sm font-medium text-[var(--color-accent)] hover:underline"
                >
                  {t('register')} <ArrowRight size={13} className="ms-1" />
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
