import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getContentFiles } from '@/lib/mdx';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Clock, ArrowRight } from 'lucide-react';

export default function InsightsPreview({ locale }: { locale: string }) {
  const t = useTranslations('insights');
  const posts = getContentFiles('insights').slice(0, 3);

  return (
    <section className="py-20 px-4 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <SectionHeading title={t('title')} />
          <Link
            href="/insights"
            className="hidden sm:flex items-center gap-1 text-sm text-[var(--color-accent)] hover:underline font-medium"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.length === 0 ? (
            <p className="text-[var(--color-muted)]">No posts yet.</p>
          ) : (
            posts.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="h-40 bg-[var(--color-border)]" />
                <div className="p-5">
                  <Badge variant={post.frontmatter.type === 'article' ? 'accent' : 'muted'}>
                    {post.frontmatter.type === 'article' ? t('articles') : t('blog')}
                  </Badge>
                  <h3 className="mt-2 font-semibold leading-snug group-hover:text-[var(--color-accent)] transition-colors line-clamp-2">
                    {post.frontmatter.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-muted)] line-clamp-2">
                    {post.frontmatter.description}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-[var(--color-muted)]">
                    <span>{post.frontmatter.author}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.frontmatter.readTime} min
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
