import { getTranslations } from 'next-intl/server';
import { getContentFiles } from '@/lib/mdx';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('projects') };
}

export default async function ProjectsPage() {
  const projects = getContentFiles('projects');

  return (
    <div id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading title="Projects" subtitle="Research initiatives and collaborative engineering projects." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <Link
            key={proj.slug}
            href={`/projects/${proj.slug}`}
            className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-40 bg-[var(--color-surface)]" />
            <div className="p-5">
              <div className="flex gap-2">
                <Badge variant={proj.frontmatter.status === 'Active' ? 'success' : 'muted'}>
                  {proj.frontmatter.status}
                </Badge>
                {proj.frontmatter.domain && (
                  <Badge variant="accent">{proj.frontmatter.domain}</Badge>
                )}
              </div>
              <h2 className="mt-3 font-semibold leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                {proj.frontmatter.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)] line-clamp-2">
                {proj.frontmatter.description}
              </p>
              {proj.frontmatter.partners && (
                <p className="mt-3 text-xs text-[var(--color-muted)]">
                  Partners: {proj.frontmatter.partners.join(', ')}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
