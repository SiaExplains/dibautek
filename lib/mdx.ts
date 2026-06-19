import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { readTime } from './utils';

const contentDir = path.join(process.cwd(), 'content');

export interface FrontMatter {
  title: string;
  slug: string;
  type?: string;
  date?: string;
  endDate?: string;
  author?: string;
  description?: string;
  coverImage?: string;
  tags?: string[];
  category?: string;
  featured?: boolean;
  draft?: boolean;
  readTime?: number;
  locale?: string;
  instructor?: string;
  level?: string;
  duration?: string;
  sessions?: number;
  format?: string;
  price?: number | string;
  totalLessons?: number;
  estimatedHours?: number;
  accessTier?: 'free' | 'premium';
  status?: string;
  domain?: string;
  partners?: string[];
  startDate?: string;
  capacity?: number;
  time?: string;
  location?: string;
  registrationDeadline?: string;
  speakers?: string[];
}

export interface MDXContent {
  frontmatter: FrontMatter;
  content: string;
  slug: string;
}

export function getContentFiles(folder: string): MDXContent[] {
  const dir = path.join(contentDir, folder);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
      const { data, content } = matter(raw);
      const slug = data.slug || file.replace('.mdx', '');
      return {
        frontmatter: {
          ...data,
          slug,
          readTime: data.readTime ?? readTime(content),
        } as FrontMatter,
        content,
        slug,
      };
    })
    .filter((item) => !item.frontmatter.draft);
}

export function getContentBySlug(folder: string, slug: string): MDXContent | null {
  const items = getContentFiles(folder);
  return items.find((item) => item.slug === slug) ?? null;
}
