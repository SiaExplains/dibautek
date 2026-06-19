import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title') };
}

export default async function ContactPage() {
  const t = await getTranslations('contact');

  return (
    <div id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
      <p className="text-[var(--color-muted)] mb-12">{t('response')}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <form className="space-y-5">
          {[
            { key: 'name', type: 'text', label: t('name') },
            { key: 'email', type: 'email', label: t('email') },
            { key: 'subject', type: 'text', label: t('subject') },
          ].map(({ key, type, label }) => (
            <div key={key}>
              <label className="block text-sm font-medium mb-1.5">{label}</label>
              <input
                type={type}
                name={key}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium mb-1.5">{t('message')}</label>
            <textarea
              name="message"
              rows={5}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold hover:bg-sky-700 transition-colors"
          >
            {t('submit')}
          </button>
        </form>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">BauTEK e.V.</h3>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">
              Bau- und Technologie-Kooperation e.V.<br />
              [INSERT: Straße und Hausnummer]<br />
              [INSERT: PLZ] Berlin, Deutschland
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Email</h3>
            <a href="mailto:info@bautek.de" className="text-sm text-[var(--color-accent)] hover:underline">
              info@bautek.de
            </a>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Response Time</h3>
            <p className="text-sm text-[var(--color-muted)]">{t('response')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
