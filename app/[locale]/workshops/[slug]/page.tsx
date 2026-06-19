import { getContentBySlug, getContentFiles } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';

export async function generateStaticParams() {
  return getContentFiles('workshops').map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ws = getContentBySlug('workshops', slug);
  if (!ws) return {};
  return { title: ws.frontmatter.title };
}

export default async function WorkshopDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ws = getContentBySlug('workshops', slug);
  if (!ws) notFound();

  return (
    <article id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
      <div className="flex gap-2 flex-wrap">
        <Badge variant="accent">{ws.frontmatter.level}</Badge>
        <Badge variant="muted">{ws.frontmatter.format}</Badge>
      </div>
      <h1 className="mt-4 text-3xl font-bold">{ws.frontmatter.title}</h1>
      <p className="mt-2 text-[var(--color-muted)]">
        Instructor: <strong>{ws.frontmatter.instructor}</strong> · {ws.frontmatter.sessions} sessions · {ws.frontmatter.duration}
      </p>
      <div className="mt-6 p-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
        <p className="text-lg font-semibold text-[var(--color-accent-warm)]">
          {ws.frontmatter.price === 0 ? 'Free for Premium members' : `€${ws.frontmatter.price}`}
        </p>
        <button className="mt-3 px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium text-sm hover:bg-sky-700 transition-colors">
          Enroll Now
        </button>
      </div>
      <div className="mt-10 prose prose-slate dark:prose-invert max-w-none">
        <MDXRemote source={ws.content} />
      </div>
    </article>
  );
}
