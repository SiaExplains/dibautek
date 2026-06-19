import { getTranslations } from 'next-intl/server';

const faqs = [
  {
    category: 'About BauTEK',
    items: [
      { q: 'What is BauTEK e.V.?', a: 'BauTEK e.V. (Bau- und Technologie-Kooperation e.V.) is a registered German nonprofit association that bridges Germany and Iran through technology, engineering, education, and interdisciplinary innovation.' },
      { q: 'Who can join BauTEK?', a: 'Anyone with an interest in engineering, architecture, technology, or research with a connection to Germany or Iran can join. We welcome students, early-career professionals, and senior experts.' },
      { q: 'Where is BauTEK based?', a: 'BauTEK is registered in Berlin, Germany. Our events take place in Berlin and digitally, with partner events in Tehran.' },
    ],
  },
  {
    category: 'Membership',
    items: [
      { q: 'What is the difference between Free and Premium membership?', a: 'Free members get access to all public content, events, and the newsletter. Premium members (€9/month or €89/year) additionally get course enrollments, workshop priority access, the full resources library, the member directory, and job board posting rights.' },
      { q: 'Can I cancel my Premium membership anytime?', a: 'Yes. Premium membership is subscription-based and can be cancelled at any time. Access continues until the end of the billing period.' },
      { q: 'Are there student discounts?', a: 'We are working on student pricing. Contact us at info@bautek.de with your student ID and we will discuss options.' },
    ],
  },
  {
    category: 'Events',
    items: [
      { q: 'Are events online or in-person?', a: 'We run a mix of both. Major conferences are hybrid (Berlin venue + online stream). Webinars are online-only. Some workshops are in-person only.' },
      { q: 'How do I register for an event?', a: 'Click "Register" on any event page. Free events require a simple email confirmation. Paid events go through our payment system.' },
    ],
  },
  {
    category: 'Technical',
    items: [
      { q: 'I forgot my password. What do I do?', a: 'Click "Forgot password?" on the login page and enter your email address. You will receive a reset link within a few minutes.' },
      { q: 'How do I update my profile?', a: 'Log in and go to Dashboard → Profile. You can update your name, bio, and profile picture there.' },
    ],
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faq' });
  return { title: t('title') };
}

export default async function FAQPage() {
  const t = await getTranslations('faq');

  return (
    <div id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-3xl font-bold mb-12">{t('title')}</h1>
      <div className="space-y-12">
        {faqs.map((section) => (
          <section key={section.category}>
            <h2 className="text-lg font-semibold mb-4 text-[var(--color-accent)]">{section.category}</h2>
            <div className="space-y-4">
              {section.items.map((item) => (
                <details key={item.q} className="group rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-medium text-sm list-none">
                    {item.q}
                    <span className="ms-4 shrink-0 text-[var(--color-muted)] group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="px-5 pb-4 text-sm text-[var(--color-muted)] leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
