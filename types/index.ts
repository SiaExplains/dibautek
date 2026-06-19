export type Locale = 'en' | 'de' | 'fa';

export interface Post {
  title: string;
  slug: string;
  type: 'article' | 'blog';
  date: string;
  author: string;
  description: string;
  coverImage?: string;
  tags?: string[];
  category?: string;
  featured?: boolean;
  readTime?: number;
  locale?: string;
  content: string;
}

export interface Event {
  title: string;
  slug: string;
  date: string;
  endDate?: string;
  time?: string;
  location?: string;
  type: 'conference' | 'workshop' | 'webinar' | 'meetup' | 'networking';
  capacity?: number;
  registrationDeadline?: string;
  price?: string;
  speakers?: string[];
  coverImage?: string;
  tags?: string[];
  featured?: boolean;
  description?: string;
  content: string;
}

export interface Workshop {
  title: string;
  slug: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration?: string;
  sessions?: number;
  format?: string;
  price?: number;
  tags?: string[];
  coverImage?: string;
  description?: string;
  content: string;
}

export interface Course {
  title: string;
  slug: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  totalLessons?: number;
  estimatedHours?: number;
  accessTier: 'free' | 'premium';
  tags?: string[];
  coverImage?: string;
  featured?: boolean;
  description?: string;
  content: string;
}

export interface Project {
  title: string;
  slug: string;
  status: 'Active' | 'Completed' | 'Planning';
  domain?: string;
  partners?: string[];
  startDate?: string;
  coverImage?: string;
  tags?: string[];
  featured?: boolean;
  description?: string;
  content: string;
}

export interface UserProfile {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
  bio?: string | null;
  role: string;
  membershipTier: string;
  isPublicProfile: boolean;
  createdAt: Date;
}
