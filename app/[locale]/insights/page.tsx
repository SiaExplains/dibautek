import { getTranslations } from 'next-intl/server';
import { getContentFiles } from '@/lib/mdx';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Clock, ArrowRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'insights' });
  return { title: t('title') };
}

export default async function InsightsPage() {
  const t = await getTranslations('insights');
  const posts = getContentFiles('insights');

  return (
    <div id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading title={t('title')} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-48 bg-[var(--color-surface)]" />
            <div className="p-6">
              <Badge variant={post.frontmatter.type === 'article' ? 'accent' : 'muted'}>
                {post.frontmatter.type === 'article' ? t('articles') : t('blog')}
              </Badge>
              <h2 className="mt-3 text-lg font-semibold leading-snug group-hover:text-[var(--color-accent)] transition-colors line-clamp-2">
                {post.frontmatter.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)] line-clamp-3">
                {post.frontmatter.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-muted)]">
                <span>{post.frontmatter.author}</span>
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {post.frontmatter.readTime} min
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
                {t('readMore')} <ArrowRight size={13} className="ms-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
