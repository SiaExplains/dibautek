import { getContentBySlug, getContentFiles } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';

export async function generateStaticParams() {
  return getContentFiles('projects').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proj = getContentBySlug('projects', slug);
  if (!proj) return {};
  return { title: proj.frontmatter.title };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proj = getContentBySlug('projects', slug);
  if (!proj) notFound();

  return (
    <article id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
      <div className="flex gap-2 flex-wrap">
        <Badge variant={proj.frontmatter.status === 'Active' ? 'success' : 'muted'}>
          {proj.frontmatter.status}
        </Badge>
        {proj.frontmatter.domain && <Badge variant="accent">{proj.frontmatter.domain}</Badge>}
      </div>
      <h1 className="mt-4 text-3xl font-bold">{proj.frontmatter.title}</h1>
      {proj.frontmatter.partners && (
        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Partners: {proj.frontmatter.partners.join(' · ')}
        </p>
      )}
      <div className="mt-10 prose prose-slate dark:prose-invert max-w-none">
        <MDXRemote source={proj.content} />
      </div>
    </article>
  );
}
