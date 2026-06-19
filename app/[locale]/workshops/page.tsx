import { getTranslations } from 'next-intl/server';
import { getContentFiles } from '@/lib/mdx';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'workshops' });
  return { title: t('title') };
}

export default async function WorkshopsPage() {
  const t = await getTranslations('workshops');
  const workshops = getContentFiles('workshops');

  return (
    <div id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading title={t('title')} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workshops.map((ws) => (
          <div
            key={ws.slug}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-40 bg-[var(--color-surface)]" />
            <div className="p-5">
              <div className="flex gap-2">
                <Badge variant="accent">{ws.frontmatter.level}</Badge>
                <Badge variant="muted">{ws.frontmatter.format}</Badge>
              </div>
              <h2 className="mt-3 font-semibold leading-snug">{ws.frontmatter.title}</h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {ws.frontmatter.instructor} · {ws.frontmatter.sessions} sessions · {ws.frontmatter.duration}
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--color-accent-warm)]">
                {ws.frontmatter.price === 0
                  ? 'Free for Premium members'
                  : `€${ws.frontmatter.price}`}
              </p>
              <Link
                href={`/workshops/${ws.slug}`}
                className="mt-4 inline-flex items-center justify-center w-full px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-sky-700 transition-colors"
              >
                {t('enroll')}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
