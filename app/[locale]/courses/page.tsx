import { getTranslations } from 'next-intl/server';
import { getContentFiles } from '@/lib/mdx';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BookOpen, Clock } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'courses' });
  return { title: t('title') };
}

export default async function CoursesPage() {
  const t = await getTranslations('courses');
  const courses = getContentFiles('courses');

  return (
    <div id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading title={t('title')} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.slug}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-40 bg-[var(--color-surface)]" />
            <div className="p-5">
              <div className="flex gap-2">
                <Badge variant={course.frontmatter.accessTier === 'premium' ? 'premium' : 'default'}>
                  {course.frontmatter.accessTier === 'premium' ? 'Premium' : 'Free'}
                </Badge>
                <Badge variant="muted">{course.frontmatter.level}</Badge>
              </div>
              <h2 className="mt-3 font-semibold leading-snug line-clamp-2">{course.frontmatter.title}</h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {course.frontmatter.instructor}
              </p>
              <div className="mt-2 flex items-center gap-4 text-xs text-[var(--color-muted)]">
                <span className="flex items-center gap-1">
                  <BookOpen size={11} /> {course.frontmatter.totalLessons} {t('lessons')}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={11} /> {course.frontmatter.estimatedHours}h
                </span>
              </div>
              <Link
                href={`/courses/${course.slug}`}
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
