import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations();

  const columns = [
    {
      heading: 'Organization',
      links: [
        { label: t('nav.about'), href: '/about' },
        { label: t('nav.projects'), href: '/projects' },
        { label: 'Partners', href: '/partners' },
        { label: t('nav.membership'), href: '/membership' },
      ],
    },
    {
      heading: 'Learn',
      links: [
        { label: t('nav.insights'), href: '/insights' },
        { label: t('nav.courses'), href: '/courses' },
        { label: t('nav.workshops'), href: '/workshops' },
        { label: t('nav.events'), href: '/events' },
        { label: t('nav.resources'), href: '/resources' },
      ],
    },
    {
      heading: 'Community',
      links: [
        { label: t('nav.speakers'), href: '/speakers' },
        { label: t('nav.jobs'), href: '/jobs' },
        { label: 'Member Directory', href: '/members' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: t('privacy.title'), href: '/privacy' },
        { label: t('terms.title'), href: '/terms' },
        { label: t('impressum.title'), href: '/impressum' },
      ],
    },
  ];

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-1">
            <Link href="/" className="font-bold text-xl tracking-tight">
              <span className="text-[var(--color-accent)]">Bau</span>TEK e.V.
            </Link>
            <p className="mt-3 text-sm text-[var(--color-muted)] leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-3 mt-4">
              {['LinkedIn', 'GitHub', 'YouTube', 'Instagram'].map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="px-2 py-1 rounded text-xs text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-border)] transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold mb-4">{col.heading}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href as '/'}
                      className="text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-muted)]">
            {t('footer.copyright')} · Eingetragener Verein, Deutschland
          </p>
          <div className="flex items-center gap-2">
            <input
              type="email"
              placeholder={t('footer.newsletter')}
              className="px-3 py-1.5 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            <button className="px-4 py-1.5 text-sm rounded-lg bg-[var(--color-accent)] text-white hover:bg-sky-700 transition-colors font-medium">
              {t('footer.subscribe')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
