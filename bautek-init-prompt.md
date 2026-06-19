# BauTEK e.V. — German-Iranian Technology & Engineering Association
## Claude Code Project Prompt

---

## Project Overview

I'm building the official website for **BauTEK e.V.** (Bau- und Technologie-Kooperation e.V.) — a registered German nonprofit association (*eingetragener Verein*) that bridges Germany and Iran through technology, engineering, education, BIM, architecture, AI, research, and interdisciplinary innovation.

The site serves multiple goals simultaneously:
- **Public presence**: Present BauTEK's mission, team, and projects to the world
- **Knowledge hub**: Publish articles, blog posts, and resources in three languages
- **Education platform**: Offer workshops, courses, and webinars to members and the public
- **Community engine**: Connect members, speakers, and collaborators across borders
- **Membership system**: Manage free and premium members with a dashboard

Every design and architecture decision should convey **credibility, openness, internationalism, and engineering precision**.

---

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **next-intl** (i18n — internationalization & routing)
- **next-themes** (dark/light mode)
- **MDX** (articles, blog posts, course content)
- **NextAuth.js v5** (authentication — login, register, sessions)
- **Prisma** + **PostgreSQL** (user data, membership, enrollment, events)
- **Stripe** (premium membership billing)
- **Resend** (transactional email — contact forms, welcome emails, newsletters)
- **Algolia** or **Meilisearch** (full-text search across all content types)
- **shadcn/ui** (component library — complex UI for dashboard, forms, tables)
- **Vercel** (deployment — configure later)

---

## Design System

### Philosophy

Professional, international, and precise — like a leading European engineering institute. The design should feel trusted and serious without being cold. It bridges German engineering culture (clean, functional, structured) with Iranian artistic sensibility (warmth, pattern, depth). No noise. No clutter. Strong typographic hierarchy, restrained color use, and a quiet sense of authority.

Reference feeling: a cross between a top-tier academic institution and a modern European tech organization.

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#0F1729` | Headings, body text, navbar (dark), key CTAs |
| `accent` | `#0284C7` | Links, active nav, highlighted CTAs, badges, focus rings |
| `accent-warm` | `#059669` | Membership badges, success states, premium highlights |
| `background` | `#F8FAFC` | Page background (light mode) |
| `surface` | `#F1F5F9` | Card backgrounds, section alternates |
| `muted` | `#64748B` | Secondary text, captions, meta info |
| `border` | `#E2E8F0` | Dividers, card outlines, input borders |

**Dark mode overrides** (via `next-themes` + Tailwind `dark:` variants):
| Token | Dark Hex | Usage |
|---|---|---|
| `background` | `#0A0F1E` | Page background |
| `surface` | `#111827` | Cards, section alternates |
| `primary` | `#F1F5F9` | Headings, body text |
| `border` | `#1E293B` | Dividers |

- **No pure white / pure black** — use semantic tokens above
- Accent (`#0284C7`) used *sparingly* — one CTA, hover states, active links
- `accent-warm` reserved for membership/premium signals only

### Typography

- **Primary font**: **Inter** (universal, clean, highly legible in all scripts)
- **Farsi fallback**: **Vazirmatn** from Google Fonts — loaded only when `locale === 'fa'`
- Headings: `font-bold`, large on hero (`text-5xl` / `text-6xl`), consistent `h1→h2→h3` hierarchy
- Body: `text-base` / `text-lg`, `leading-relaxed`, max `~72ch` for readable prose
- Consistent scale via Tailwind utilities

### Layout

- Max content width: `1280px`
- Section padding: `py-20` / `py-24`
- Card grids: `gap-6` / `gap-8`, responsive columns
- Mobile-first: all layouts must look excellent at `375px`
- **RTL support**: Farsi (`fa`) requires `dir="rtl"` on `<html>`. Use Tailwind `rtl:` variants and logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`) everywhere — never `ml-`/`mr-` directly.

---

## Internationalization (i18n)

### Supported Locales

| Code | Language | Direction | Default? |
|------|----------|-----------|----------|
| `en` | English | LTR | ✅ Yes |
| `de` | German | LTR | No |
| `fa` | Farsi (Persian) | RTL | No |

> **Note**: Impressum, Datenschutzerklärung, and Satzung pages must have authentic German content — not placeholders — as they are legally required for a German e.V.

### Library: `next-intl`

```bash
npm install next-intl
```

Use **`next-intl`** with App Router. Handles routing, server components, client components, `generateMetadata`, and middleware.

### i18n Config

```ts
// i18n/config.ts
export const locales = ['en', 'de', 'fa'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  fa: 'فارسی',
};

export const localeDir: Record<Locale, 'ltr' | 'rtl'> = {
  en: 'ltr',
  de: 'ltr',
  fa: 'rtl',
};
```

### Routing Strategy

- `/en/...` → English
- `/de/...` → German
- `/fa/...` → Farsi (RTL layout activated)
- `/` → detects from `Accept-Language`, falls back to `en`

Middleware (`middleware.ts`) handles: locale detection → redirect → cookie persistence.

### Message Files

```
/messages
  en.json
  de.json
  fa.json
```

All UI strings live here. No hardcoded strings in components.

#### Reference schema — `en.json`

```json
{
  "nav": {
    "home": "Home",
    "about": "About",
    "insights": "Insights",
    "events": "Events",
    "workshops": "Workshops",
    "courses": "Courses",
    "projects": "Projects",
    "resources": "Resources",
    "speakers": "Speakers",
    "jobs": "Jobs",
    "membership": "Membership",
    "contact": "Contact",
    "login": "Login",
    "register": "Register",
    "dashboard": "Dashboard",
    "logout": "Logout"
  },
  "home": {
    "hero": {
      "headline": "Where Engineering Meets Innovation — Across Borders.",
      "subheadline": "BauTEK e.V. connects German and Iranian engineers, architects, researchers, and technologists through education, collaboration, and shared expertise.",
      "ctaPrimary": "Become a Member",
      "ctaSecondary": "Explore Our Work"
    },
    "mission": {
      "title": "Our Mission",
      "body": "We bridge two engineering cultures — fostering knowledge transfer, interdisciplinary collaboration, and sustainable innovation between Germany and Iran."
    },
    "stats": {
      "members": "Members",
      "events": "Events Held",
      "projects": "Active Projects",
      "countries": "Countries"
    },
    "finalCta": {
      "headline": "Ready to join the network?",
      "cta": "Join BauTEK e.V."
    }
  },
  "membership": {
    "title": "Membership",
    "free": "Free Member",
    "premium": "Premium Member",
    "joinFree": "Join Free",
    "joinPremium": "Join Premium"
  },
  "insights": {
    "title": "Insights",
    "readMore": "Read More",
    "articles": "Articles",
    "blog": "Blog"
  },
  "events": {
    "title": "Events",
    "register": "Register",
    "upcoming": "Upcoming",
    "past": "Past Events"
  },
  "workshops": {
    "title": "Workshops",
    "enroll": "Enroll Now",
    "seats": "seats left"
  },
  "courses": {
    "title": "Courses",
    "enroll": "Enroll",
    "lessons": "lessons",
    "level": "Level"
  },
  "search": {
    "placeholder": "Search articles, events, courses...",
    "results": "results for",
    "noResults": "No results found."
  },
  "contact": {
    "title": "Contact Us",
    "name": "Full Name",
    "email": "Email Address",
    "subject": "Subject",
    "message": "Message",
    "submit": "Send Message",
    "response": "We aim to reply within 2 business days."
  },
  "footer": {
    "tagline": "Bridging Engineering. Building Futures.",
    "newsletter": "Subscribe to our newsletter",
    "subscribe": "Subscribe",
    "copyright": "© 2025 BauTEK e.V. All rights reserved."
  },
  "auth": {
    "login": "Log In",
    "register": "Create Account",
    "email": "Email",
    "password": "Password",
    "forgotPassword": "Forgot password?",
    "noAccount": "Don't have an account?",
    "hasAccount": "Already have an account?"
  },
  "dashboard": {
    "welcome": "Welcome back",
    "myCourses": "My Courses",
    "myEvents": "My Events",
    "membership": "Membership",
    "profile": "Profile",
    "savedContent": "Saved Content"
  },
  "faq": { "title": "Frequently Asked Questions" },
  "privacy": { "title": "Privacy Policy" },
  "terms": { "title": "Terms & Conditions" },
  "impressum": { "title": "Impressum" }
}
```

Provide realistic translations for `de.json` and `fa.json`. Mark any copy needing human review as `[TRANSLATE]`.

### RTL Layout Rules (Farsi)

When `locale === 'fa'`:
- `<html lang="fa" dir="rtl">` set in root layout via `localeDir[locale]`
- All directional classes use logical variants: `ms-` / `me-`, `ps-` / `pe-`
- Navbar flips via `rtl:flex-row-reverse`
- Dropdowns open from the correct side
- Load **Vazirmatn** font for Persian script

```ts
// app/[locale]/layout.tsx
const font = locale === 'fa' ? vazirmatn : inter;
```

### Language Switcher

Location: `components/ui/LanguageSwitcher.tsx`
- Dropdown in Navbar (desktop) + list in mobile hamburger menu
- Shows current locale label, opens all 3 options
- Preserves current route path when switching
- Styled minimally: bordered, no heavy UI library override

---

## Dark / Light Mode

Use **`next-themes`**:

```bash
npm install next-themes
```

- Default: **light**
- `ThemeProvider` wraps the root layout
- Toggle button in Navbar (sun/moon icon, Lucide icons)
- All color tokens use `dark:` Tailwind variant
- User preference persisted in `localStorage` via `next-themes`
- `suppressHydrationWarning` on `<html>` to prevent flash

```tsx
// components/ui/ThemeToggle.tsx
'use client';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-md hover:bg-surface transition-colors"
      aria-label="Toggle theme">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
```

---

## Authentication (NextAuth.js v5)

```bash
npm install next-auth@beta
```

### Strategy

- **Email + Password** (credentials provider) with bcrypt hashing
- **OAuth**: Google provider (optional, scaffold the slot)
- Sessions stored as JWT (stateless) for Vercel edge compatibility
- Protected routes via middleware: `/dashboard/**`, `/admin/**`

### Auth Routes

```
/app/[locale]/auth/
  login/page.tsx
  register/page.tsx
  forgot-password/page.tsx
```

### Middleware Protection

```ts
// middleware.ts — combine next-intl + NextAuth matchers
export { auth as middleware } from '@/auth';
// Protected: /[locale]/dashboard/**, /[locale]/admin/**
```

---

## Membership System

### Tiers

| Tier | Price | Access |
|------|-------|--------|
| **Free** | €0/month | Public content, events calendar, newsletter |
| **Premium** | €9/month or €89/year | Courses, workshop priority, resources library, member directory, job board |

### Stripe Integration

```bash
npm install stripe @stripe/stripe-js
```

- Stripe Checkout for premium subscription
- Webhook handler: `/api/webhooks/stripe/route.ts`
- Membership status stored in Prisma `User` model (`membershipTier`, `stripeCustomerId`, `membershipExpiresAt`)
- Premium content gated via server-side session check

### Prisma User Model (excerpt)

```prisma
model User {
  id                  String    @id @default(cuid())
  name                String?
  email               String    @unique
  emailVerified       DateTime?
  passwordHash        String?
  image               String?
  bio                 String?
  role                String    @default("member") // member | admin
  membershipTier      String    @default("free") // free | premium
  stripeCustomerId    String?
  membershipExpiresAt DateTime?
  isPublicProfile     Boolean   @default(false)
  createdAt           DateTime  @default(now())
  enrollments         Enrollment[]
  savedContent        SavedContent[]
  accounts            Account[]
  sessions            Session[]
}
```

---

## Content Architecture

All editorial content is **MDX-powered**. Frontmatter defines metadata; body is rich Markdown + React components.

### Content Types & Frontmatter

#### Articles (long-form, expert)
```yaml
---
title: "BIM in Iranian Infrastructure: Lessons from German Practice"
slug: "bim-iran-infrastructure-german-lessons"
type: "article"          # article | blog
date: "2025-09-15"
author: "Dr. Parisa Ahmadi"
description: "A comparative analysis of BIM adoption in German and Iranian infrastructure projects (~150 chars)"
coverImage: "/images/articles/bim-cover.jpg"
tags: ["BIM", "Infrastructure", "Germany", "Iran"]
category: "Engineering"
featured: true
draft: false
readTime: 12
locale: "en"             # primary locale of the content
---
```

#### Blog Posts (news, updates, community)
```yaml
---
title: "BauTEK Hosts First Hybrid Conference in Berlin"
slug: "bautek-berlin-hybrid-conference-2025"
type: "blog"
date: "2025-10-01"
author: "BauTEK Editorial"
description: "Recap of our October 2025 hybrid conference with 200+ attendees."
coverImage: "/images/blog/conference.jpg"
tags: ["Events", "Community", "Berlin"]
featured: false
draft: false
readTime: 4
---
```

#### Events
```yaml
---
title: "BIM Workshop: Practical Revit for Structural Engineers"
slug: "bim-workshop-revit-structural-2025"
date: "2025-11-20"
endDate: "2025-11-20"
time: "10:00–17:00 CET"
location: "Berlin, Germany (Hybrid)"
type: "workshop"         # conference | workshop | webinar | meetup | networking
capacity: 30
registrationDeadline: "2025-11-15"
price: "Free for Premium members / €49 public"
speakers: ["Dr. Mehdi Karimi", "Ing. Klaus Weber"]
coverImage: "/images/events/bim-workshop.jpg"
tags: ["BIM", "Revit", "Structural Engineering"]
featured: true
draft: false
---
```

#### Workshops (structured, enrollable)
```yaml
---
title: "Introduction to BIM with Revit"
slug: "intro-bim-revit"
instructor: "Dr. Mehdi Karimi"
level: "Beginner"        # Beginner | Intermediate | Advanced
duration: "8 hours"
sessions: 4
format: "Online Live"    # Online Live | In-Person | Self-Paced
price: 0                 # 0 = free for premium; positive = public price in EUR
tags: ["BIM", "Revit", "Architecture"]
coverImage: "/images/workshops/bim-revit.jpg"
draft: false
---
```

#### Courses (self-paced, structured curriculum)
```yaml
---
title: "AI in Civil Engineering: From Theory to Practice"
slug: "ai-civil-engineering"
instructor: "Prof. Shirin Tehrani"
level: "Intermediate"
totalLessons: 24
estimatedHours: 18
accessTier: "premium"    # free | premium
tags: ["AI", "Civil Engineering", "Machine Learning"]
coverImage: "/images/courses/ai-civil.jpg"
featured: true
draft: false
---
```

#### Projects Showcase
```yaml
---
title: "Smart Infrastructure Monitoring: Tehran–Berlin Pilot"
slug: "smart-infrastructure-tehran-berlin"
status: "Active"          # Active | Completed | Planning
domain: "Smart Cities"
partners: ["TU Berlin", "Sharif University"]
startDate: "2025-01-01"
coverImage: "/images/projects/smart-infra.jpg"
tags: ["IoT", "Smart Cities", "Research"]
featured: true
draft: false
---
```

---

## Site Structure & Pages

### 1. Home `/`
- Sticky navbar (transparent → solid on scroll)
- **Hero**: Bold headline, sub-headline, two CTAs (`Become a Member` primary, `Explore Our Work` secondary)
- **Mission strip**: 3-column values overview (icons + brief text)
- **Stats bar**: animated counters — Members, Events, Projects, Countries
- **Featured Insights**: 3 latest articles/blog posts
- **Upcoming Events**: next 2–3 events in card format
- **Featured Courses/Workshops**: 2–3 picks
- **Partners & Sponsors strip**: logo row
- **Newsletter signup**: minimal inline form
- **Final CTA section**: "Join the network"
- **Footer**

### 2. About `/about`
- Mission & vision statement
- History of the association (founding, milestones)
- Board & team (photo, name, role, bio — placeholder)
- Values (4–5 values with icons)
- DSGVO-compliant contact anchor

### 3. Insights `/insights`
- Unified hub for Articles + Blog
- Filter tabs: All | Articles | Blog
- Tag filter sidebar/dropdown
- Search integration (Algolia/Meilisearch)
- Card grid: cover image, type badge, title, excerpt, author, date, read time

### 4. Insight Detail `/insights/[slug]`
- MDX rendered content
- Author, date, read time, tags
- Auto-generated Table of Contents (from headings)
- Related posts at bottom
- Social share buttons
- CTA strip: "Join BauTEK to access premium content"

### 5. Events `/events`
- Calendar view + list view toggle
- Filter: Upcoming / Past, type (conference, workshop, webinar, meetup)
- Event cards: date, location, type badge, title, speaker previews, registration CTA

### 6. Event Detail `/events/[slug]`
- Full event info: date, time, location, capacity, speakers
- Registration form (name, email, ticket type)
- Speaker cards
- Agenda / schedule section
- Map embed placeholder

### 7. Workshops `/workshops`
- Grid of enrollable workshops
- Filter: format (online/in-person/self-paced), level, topic
- Each card: cover, instructor, level badge, format, seats left, price/tier badge

### 8. Workshop Detail `/workshops/[slug]`
- Full description, syllabus, instructor bio
- Enrollment CTA (gated: premium members free, public price)
- Session schedule
- Prerequisites

### 9. Courses `/courses`
- Course catalog grid
- Filter: level, topic, access tier (free/premium)
- Each card: cover, instructor, lessons count, hours estimate, level, access badge

### 10. Course Detail `/courses/[slug]`
- Curriculum outline (modules + lessons list)
- Instructor card
- What you'll learn (bullet list)
- Enroll CTA (tier-gated)

### 11. Projects Showcase `/projects`
- Grid of association projects
- Filter: status (Active / Completed), domain, tags
- Each card: cover, domain badge, partner logos, status badge, description

### 12. Project Detail `/projects/[slug]`
- Full description, goals, partners, timeline
- Team involved
- Outcomes / impact (if completed)
- Related publications / resources

### 13. Resources Library `/resources`
- Filterable library: PDFs, guides, templates, research papers
- Access: some public, premium-gated resources clearly marked
- Download tracking (requires login for premium)

### 14. Speakers Directory `/speakers`
- Searchable directory of past and upcoming speakers
- Each speaker: photo, name, title, organization, topics, talk history
- CTA: "Become a Speaker" form

### 15. Job Board `/jobs`
- Listings relevant to BauTEK domains (engineering, tech, BIM, AI, research)
- Premium members can post jobs
- Each listing: title, company, location, type (full-time / part-time / remote / research), posted date, apply link

### 16. Membership `/membership`
- Clear comparison table: Free vs. Premium
- Feature checklist per tier
- Stripe Checkout CTA for Premium
- Testimonials from existing members
- FAQ accordion

### 17. Login `/auth/login`
- Email + password form
- Google OAuth button (placeholder hook)
- Forgot password link
- Register link

### 18. Register `/auth/register`
- Name, email, password, confirm password
- Accept terms checkbox
- Free tier by default, optional upgrade prompt

### 19. Member Dashboard `/dashboard`
- Welcome card (name, membership tier badge)
- Quick stats: enrolled courses, saved items, upcoming events
- My Courses (progress bars)
- My Events (upcoming registrations)
- Saved Content (bookmarked articles/resources)
- Profile edit link
- Membership status + upgrade CTA (if free)

### 20. Member Directory `/members`
- Public profiles only (`isPublicProfile: true`)
- Premium feature — searchable by name, domain, location
- Each card: photo, name, role, tags

### 21. Partner & Sponsor Page `/partners`
- Partner logos with names, descriptions, links
- "Become a Partner" section with inquiry form

### 22. Contact `/contact`
- Contact form: Name, Email, Subject, Message
- Response time note
- Association address + email
- Social links
- Optional Calendly placeholder for board meetings

### 23. FAQ `/faq`
- Accordion by category: About BauTEK, Membership, Events, Technical
- Search/filter within FAQ

### 24. Search `/search`
- Global search across: articles, blog, events, workshops, courses, projects, resources
- Powered by Algolia InstantSearch or Meilisearch
- Filterable by content type
- Highlighted search terms in results

### 25. Newsletter `/api/newsletter/subscribe`
- API route — email collection via Resend audience
- Success/error toast feedback
- DSGVO double opt-in flow

### 26. Privacy Policy `/privacy`
- **Full DSGVO-compliant content in German and English** — not placeholder
- Covers: data controller (Verein name + address), data processed, cookies, third-party services, user rights under DSGVO Art. 13/14

### 27. Terms & Conditions `/terms`
- Placeholder (clearly marked `[LEGAL REVIEW REQUIRED]`)

### 28. Impressum `/impressum`
- **Required German legal content**: Verein name, Registergericht, Vereinsregister Nr., Vorstand, contact
- Static page — no placeholder, must be real

### 29. Cookie Consent
- DSGVO-compliant cookie banner on first visit
- Options: Accept All / Reject Non-Essential / Manage Preferences
- Preferences stored in `localStorage`
- No analytics/tracking scripts fire before consent

---

## Navigation

### Top Navbar

- Logo (`BauTEK e.V.`) — left (flips right in RTL)
- Links: Insights, Events, Workshops, Courses, Projects, Membership
- **Language Switcher** (dropdown)
- **Theme Toggle** (sun/moon icon)
- **Auth**: `Login` + `Register` buttons (logged out) / `Dashboard` + avatar dropdown (logged in)
- Mobile: hamburger → full overlay menu with all links, language switcher, theme toggle, auth

Behavior:
- Sticky on scroll, `backdrop-blur` + subtle border after 60px scroll
- All `<Link>` components use `i18n/navigation` (locale-aware), not `next/link` directly

### Footer

- Logo + tagline: *"Bridging Engineering. Building Futures."*
- Columns:
  - **Organization**: About, Projects, Partners, Membership
  - **Learn**: Insights, Courses, Workshops, Events, Resources
  - **Community**: Speakers, Jobs, Member Directory, Newsletter
  - **Legal**: Privacy, Terms, Impressum, Cookie Settings
- Social icons: LinkedIn, GitHub, YouTube, Instagram (placeholder hrefs)
- Copyright: `© 2025 BauTEK e.V. All rights reserved. · Eingetragener Verein, Deutschland`

---

## Architecture

```
/app
  /[locale]                              ← Dynamic locale segment (en | de | fa)
    /layout.tsx                          ← Root layout — sets lang + dir, loads font, theme provider
    /page.tsx                            ← Home
    /about/page.tsx
    /contact/page.tsx
    /faq/page.tsx
    /privacy/page.tsx
    /terms/page.tsx
    /impressum/page.tsx
    /insights
      /page.tsx                          ← Unified articles + blog list
      /[slug]/page.tsx                   ← Article / blog post detail (MDX)
    /events
      /page.tsx
      /[slug]/page.tsx
    /workshops
      /page.tsx
      /[slug]/page.tsx
    /courses
      /page.tsx
      /[slug]/page.tsx
    /projects
      /page.tsx
      /[slug]/page.tsx
    /resources/page.tsx
    /speakers/page.tsx
    /jobs/page.tsx
    /membership/page.tsx
    /members/page.tsx                    ← Member directory (premium gate)
    /partners/page.tsx
    /search/page.tsx
    /auth
      /login/page.tsx
      /register/page.tsx
      /forgot-password/page.tsx
    /dashboard
      /layout.tsx                        ← Protected layout (auth guard)
      /page.tsx                          ← Dashboard home
      /profile/page.tsx
      /courses/page.tsx
      /events/page.tsx
      /saved/page.tsx
      /membership/page.tsx

/api
  /auth/[...nextauth]/route.ts           ← NextAuth handler
  /newsletter/subscribe/route.ts
  /webhooks/stripe/route.ts
  /search/route.ts                       ← Proxy to Algolia/Meilisearch (server-side key)
  /contact/route.ts                      ← Resend email handler

/i18n
  /config.ts
  /navigation.ts                         ← createNavigation from next-intl
  /request.ts                            ← getRequestConfig

/messages
  /en.json
  /de.json
  /fa.json

/components
  /layout
    Navbar.tsx
    Footer.tsx
    CookieBanner.tsx
  /home
    Hero.tsx
    MissionStrip.tsx
    StatsBar.tsx
    InsightsPreview.tsx
    EventsPreview.tsx
    CoursesPreview.tsx
    PartnersStrip.tsx
    NewsletterSignup.tsx
    FinalCTA.tsx
  /insights
    InsightCard.tsx
    TableOfContents.tsx
    RelatedPosts.tsx
  /events
    EventCard.tsx
    EventCalendar.tsx
  /workshops
    WorkshopCard.tsx
  /courses
    CourseCard.tsx
    CurriculumOutline.tsx
  /projects
    ProjectCard.tsx
  /membership
    PricingTable.tsx
    MembershipBadge.tsx
  /dashboard
    DashboardNav.tsx
    CourseProgress.tsx
    SavedContentList.tsx
  /search
    SearchBar.tsx
    SearchResults.tsx
  /ui
    Button.tsx                           ← Primary / Secondary / Ghost / Outline variants
    Badge.tsx                            ← type, level, access-tier badges
    SectionHeading.tsx
    Avatar.tsx
    Accordion.tsx                        ← FAQ
    Modal.tsx
    Toast.tsx
    LanguageSwitcher.tsx
    ThemeToggle.tsx
    ContactForm.tsx
    PremiumGate.tsx                      ← Wrapper that shows upgrade CTA if not premium

/content
  /insights
    sample-bim-article.mdx
    sample-community-blog.mdx
  /events
    sample-workshop-event.mdx
  /workshops
    sample-bim-workshop.mdx
  /courses
    sample-ai-course.mdx
  /projects
    sample-smart-infra.mdx

/lib
  /mdx.ts                                ← MDX parsing + frontmatter utilities
  /utils.ts                              ← readTime, slugify, formatDate, truncate
  /auth.ts                               ← NextAuth config
  /prisma.ts                             ← Prisma client singleton
  /stripe.ts                             ← Stripe client singleton
  /resend.ts                             ← Resend client singleton
  /search.ts                             ← Search client (Algolia/Meilisearch)
  /membership.ts                         ← Tier-check helpers (isPremium, canAccess)

/types
  /index.ts                              ← Post, Event, Workshop, Course, Project, User, Locale types

/prisma
  /schema.prisma

/public
  /images
    /og-default.png
    /logo.svg
    /logo-dark.svg

middleware.ts                            ← next-intl + NextAuth combined
next.config.ts                           ← withNextIntl()
tailwind.config.ts                       ← design tokens, RTL plugin, dark mode
auth.ts                                  ← NextAuth v5 config export
```

---

## SEO Requirements

Every page must have:
- Dynamic `<title>` and `<meta description>` via `generateMetadata` (localized via `getTranslations`)
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:locale`
- Twitter card meta
- Canonical URLs (locale-prefixed)
- `alternates.languages` with hreflang for all 3 locales

```ts
alternates: {
  canonical: `https://bautek.de/${locale}`,
  languages: {
    'en': 'https://bautek.de/en',
    'de': 'https://bautek.de/de',
    'fa': 'https://bautek.de/fa',
  },
},
```

- **Structured data (JSON-LD)**:
  - Home: `Organization` schema (name, url, logo, contactPoint)
  - Articles/Blog: `Article` schema (headline, author, datePublished)
  - Events: `Event` schema (name, startDate, location, organizer)
  - Courses: `Course` schema (name, provider, description)
- `sitemap.xml` — auto-generated, all locale variants of every URL
- `robots.txt`

---

## Performance & Accessibility

### Performance
- All images via `next/image` with `priority` only on above-the-fold hero
- No render-blocking scripts
- Fonts preloaded, subset to used character ranges
- Stable CLS — no layout shifts
- Target Lighthouse ≥ 90 on mobile for all public pages

### Accessibility (WCAG 2.1 AA)
- All interactive elements keyboard-accessible (focus rings visible)
- Semantic HTML throughout (`<main>`, `<nav>`, `<article>`, `<aside>`, landmarks)
- ARIA labels on icon-only buttons (ThemeToggle, LanguageSwitcher, search)
- Skip-to-content link in Navbar
- Color contrast ratios meet AA requirements in both light and dark mode
- All images have meaningful `alt` text

---

## Sample Content to Scaffold

### 2 Articles
1. *"BIM Adoption in Iran: Opportunities and Challenges for German-Iranian Engineering Partnerships"* — expert analysis, 12 min read
2. *"How AI is Reshaping Structural Engineering Workflows in Europe"* — 8 min read

### 2 Blog Posts
1. *"BauTEK Holds Inaugural Berlin–Tehran Knowledge Exchange Forum"* — community news, 4 min read
2. *"Meet Our New Board Members: A Message from the Vorstand"* — association update, 3 min read

### 2 Events
1. *"Annual BauTEK Conference 2025"* — Berlin, November 2025, hybrid, 200 capacity
2. *"Introduction to BIM Webinar"* — Online, October 2025, 50 capacity

### 1 Workshop
1. *"Revit for Structural Engineers — Intensive Workshop"* — 8h, 4 sessions, Berlin + Online

### 1 Course
1. *"AI in Civil Engineering: From Theory to Practice"* — 24 lessons, 18h, Premium tier

### 1 Project
1. *"Smart Infrastructure Monitoring: Tehran–Berlin Pilot"* — Active, IoT + Smart Cities

Use **realistic, opinionated content** — not lorem ipsum. Content should reflect BauTEK's dual German-Iranian engineering focus.

---

## Reference Sites

Study for tone and structure — do **not** copy visually:
- **https://www.vdi.de** — VDI (German Engineering Association) — professional, structured, trusted
- **https://linear.app** — clean SaaS UI patterns (whitespace, cards, hierarchy)
- **https://www.ted.com** — speaker directory, event structure, content discovery patterns
- **https://buildwithcraft.com** — community platform UX reference

---

## Git Repository

```
https://github.com/SiaExplains/bautek-ev
```

Scaffold directly in the repo root — do not create a nested folder.

---

## Setup Instructions

1. Clone / initialize in repo root
2. `npx create-next-app@latest` with TypeScript, Tailwind v4, App Router, ESLint
3. Install core packages:

```bash
npm install next-intl next-themes
npm install next-auth@beta
npm install @prisma/client prisma
npm install stripe @stripe/stripe-js
npm install resend
npm install lucide-react
npm install geist
npm install @fontsource/vazirmatn
npm install algoliasearch @algolia/client-search   # or: npm install meilisearch
npm install gray-matter next-mdx-remote
npm install bcryptjs
npm install @types/bcryptjs -D
```

4. Set up environment variables:

```env
# .env.local
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PREMIUM_PRICE_ID=
RESEND_API_KEY=
ALGOLIA_APP_ID=
ALGOLIA_API_KEY=
ALGOLIA_INDEX_NAME=bautek_content
NEXT_PUBLIC_ALGOLIA_APP_ID=
NEXT_PUBLIC_ALGOLIA_SEARCH_KEY=
```

5. Set up `i18n/config.ts`, `i18n/navigation.ts`, `i18n/request.ts`
6. Configure `middleware.ts` combining next-intl + NextAuth protection
7. Wrap `next.config.ts` with `withNextIntl()`
8. Initialize Prisma: `npx prisma init`, write schema, `npx prisma db push`
9. Create `/messages/en.json`, `/de.json`, `/fa.json`
10. Root layout (`/app/[locale]/layout.tsx`):
    - `<html lang={locale} dir={localeDir[locale]}>`
    - Apply Inter / Vazirmatn based on locale
    - Wrap with `NextIntlClientProvider` + `ThemeProvider` (next-themes)
11. Configure Tailwind design tokens + enable RTL plugin + dark mode `class` strategy
12. Build Navbar (LanguageSwitcher + ThemeToggle + auth-aware avatar) + Footer + CookieBanner
13. Build all public pages with translated content
14. Build auth pages (login, register, forgot-password)
15. Build protected dashboard with `auth()` guard on layout
16. Build membership page + Stripe Checkout flow
17. Scaffold MDX content library + `PremiumGate` component
18. Set up localized `generateMetadata` with hreflang on all pages
19. Add structured data (JSON-LD) on home, insights, events, courses
20. Add `sitemap.xml` (all locale variants) and `robots.txt`
21. Verify: `npm run dev` runs with zero errors
22. Verify: switch `/en` → `/de` → `/fa` — layout, direction, fonts all adapt correctly
23. Verify: logged-out user hitting `/dashboard` is redirected to `/auth/login`
24. Verify: free user accessing premium content sees the `PremiumGate` upgrade CTA

---

## Do NOT Do Yet

- Real Stripe live keys (use test mode)
- Real Calendly embed
- Full Algolia index sync pipeline (mock search with static data first)
- Admin panel / CMS
- Email automation sequences
- Analytics (Plausible, PostHog)
- Production database (use local PostgreSQL or Supabase free tier)
- Machine-translated content (mark as `[TRANSLATE]` in `de.json` and `fa.json`)
- Real Impressum details (mark fields with `[INSERT: Vereinsregisternummer]` etc.)

---

## Output After Setup

Provide:
- Full folder structure overview
- All installed packages with versions
- How to run locally (`npm run dev`)
- List of all `[TRANSLATE]` and `[INSERT]` placeholders requiring human input
- List of all environment variables that need real values before going live
- Suggested next steps: CMS integration (Sanity / Contentlayer), Algolia index pipeline, admin panel, email automation, analytics, production deployment

---

## BauTEK e.V. Identity Reference

- **Full name**: BauTEK e.V. *(Bau- und Technologie-Kooperation e.V.)*
- **Type**: Eingetragener Verein (e.V.) — registered nonprofit, Germany
- **Focus domains**: Software engineering, AI, architecture, civil/structural engineering, BIM, research, cultural heritage, knowledge transfer Germany ↔ Iran
- **Audience**: Engineers, architects, researchers, students, industry professionals — dual German-Iranian context
- **Tone**: Professional, international, collaborative, future-oriented — never bureaucratic or closed
