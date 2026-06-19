import { getContentBySlug, getContentFiles } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { Clock, Calendar } from 'lucide-react';

export async function generateStaticParams() {
  return getContentFiles('insights').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getContentBySlug('insights', slug);
  if (!post) return {};
  return { title: post.frontmatter.title, description: post.frontmatter.description };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getContentBySlug('insights', slug);
  if (!post) notFound();

  return (
    <article id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
      <div className="mb-6 flex flex-wrap gap-2 items-center">
        <Badge variant={post.frontmatter.type === 'article' ? 'accent' : 'muted'}>
          {post.frontmatter.type}
        </Badge>
        {post.frontmatter.tags?.map((tag) => (
          <Badge key={tag} variant="muted">
            {tag}
          </Badge>
        ))}
      </div>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{post.frontmatter.title}</h1>
      <p className="mt-4 text-lg text-[var(--color-muted)]">{post.frontmatter.description}</p>
      <div className="mt-4 flex items-center gap-4 text-sm text-[var(--color-muted)]">
        <span>{post.frontmatter.author}</span>
        {post.frontmatter.date && (
          <span className="flex items-center gap-1">
            <Calendar size={13} />
            {post.frontmatter.date}
          </span>
        )}
        {post.frontmatter.readTime && (
          <span className="flex items-center gap-1">
            <Clock size={13} />
            {post.frontmatter.readTime} min read
          </span>
        )}
      </div>
      <div className="h-64 bg-[var(--color-surface)] rounded-xl mt-8 mb-8" />
      <div className="prose prose-slate dark:prose-invert max-w-none leading-relaxed">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
