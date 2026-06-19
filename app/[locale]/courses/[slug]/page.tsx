import { getContentBySlug, getContentFiles } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { BookOpen, Clock } from 'lucide-react';

export async function generateStaticParams() {
  return getContentFiles('courses').map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getContentBySlug('courses', slug);
  if (!course) return {};
  return { title: course.frontmatter.title, description: course.frontmatter.description };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getContentBySlug('courses', slug);
  if (!course) notFound();

  return (
    <article id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
      <div className="flex gap-2 flex-wrap">
        <Badge variant={course.frontmatter.accessTier === 'premium' ? 'premium' : 'default'}>
          {course.frontmatter.accessTier === 'premium' ? 'Premium' : 'Free'}
        </Badge>
        <Badge variant="muted">{course.frontmatter.level}</Badge>
      </div>
      <h1 className="mt-4 text-3xl font-bold">{course.frontmatter.title}</h1>
      <p className="mt-2 text-[var(--color-muted)]">
        Instructor: <strong>{course.frontmatter.instructor}</strong>
      </p>
      <div className="mt-3 flex items-center gap-6 text-sm text-[var(--color-muted)]">
        <span className="flex items-center gap-1.5">
          <BookOpen size={14} /> {course.frontmatter.totalLessons} lessons
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} /> {course.frontmatter.estimatedHours} hours
        </span>
      </div>
      <div className="mt-6 p-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
        <button className="px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium text-sm hover:bg-sky-700 transition-colors">
          Enroll in Course
        </button>
      </div>
      <div className="mt-10 prose prose-slate dark:prose-invert max-w-none">
        <MDXRemote source={course.content} />
      </div>
    </article>
  );
}
