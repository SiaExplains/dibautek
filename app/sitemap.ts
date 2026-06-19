import { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { getContentFiles } from '@/lib/mdx';

const BASE = 'https://bautek.de';

const staticPages = [
  '',
  '/about',
  '/insights',
  '/events',
  '/workshops',
  '/courses',
  '/projects',
  '/resources',
  '/speakers',
  '/jobs',
  '/membership',
  '/contact',
  '/faq',
  '/privacy',
  '/terms',
  '/impressum',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${BASE}/${locale}${page}`,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${BASE}/${l}${page}`])
          ),
        },
      });
    }

    for (const post of getContentFiles('insights')) {
      entries.push({ url: `${BASE}/${locale}/insights/${post.slug}` });
    }
    for (const ev of getContentFiles('events')) {
      entries.push({ url: `${BASE}/${locale}/events/${ev.slug}` });
    }
    for (const ws of getContentFiles('workshops')) {
      entries.push({ url: `${BASE}/${locale}/workshops/${ws.slug}` });
    }
    for (const course of getContentFiles('courses')) {
      entries.push({ url: `${BASE}/${locale}/courses/${course.slug}` });
    }
    for (const proj of getContentFiles('projects')) {
      entries.push({ url: `${BASE}/${locale}/projects/${proj.slug}` });
    }
  }

  return entries;
}
