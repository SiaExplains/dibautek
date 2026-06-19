import { getContentBySlug, getContentFiles } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export async function generateStaticParams() {
  return getContentFiles('events').map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ev = getContentBySlug('events', slug);
  if (!ev) return {};
  return { title: ev.frontmatter.title };
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ev = getContentBySlug('events', slug);
  if (!ev) notFound();

  return (
    <article id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
      <Badge variant="accent">{ev.frontmatter.type}</Badge>
      <h1 className="mt-4 text-3xl md:text-4xl font-bold">{ev.frontmatter.title}</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ev.frontmatter.date && (
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <Calendar size={15} /> {ev.frontmatter.date}
            {ev.frontmatter.time && ` · ${ev.frontmatter.time}`}
          </div>
        )}
        {ev.frontmatter.location && (
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <MapPin size={15} /> {ev.frontmatter.location}
          </div>
        )}
        {ev.frontmatter.capacity && (
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <Users size={15} /> Capacity: {ev.frontmatter.capacity}
          </div>
        )}
        {ev.frontmatter.registrationDeadline && (
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <Clock size={15} /> Register by: {ev.frontmatter.registrationDeadline}
          </div>
        )}
      </div>
      {ev.frontmatter.speakers && ev.frontmatter.speakers.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-medium mb-2">Speakers</p>
          <div className="flex flex-wrap gap-2">
            {ev.frontmatter.speakers.map((s) => (
              <span key={s} className="px-3 py-1 rounded-full bg-[var(--color-surface)] text-sm">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="mt-8 p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
        <p className="text-sm font-medium mb-1">Registration</p>
        <p className="text-sm text-[var(--color-muted)] mb-3">{ev.frontmatter.price ?? 'Free'}</p>
        <button className="px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium text-sm hover:bg-sky-700 transition-colors">
          Register Now
        </button>
      </div>
      <div className="mt-10 prose prose-slate dark:prose-invert max-w-none">
        <MDXRemote source={ev.content} />
      </div>
    </article>
  );
}
