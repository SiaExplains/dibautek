import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });
  return { title: t('title') };
}

export default async function PrivacyPage() {
  const t = await getTranslations('privacy');

  return (
    <div id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">Stand: [INSERT: Datum]</p>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold mb-3">1. Verantwortlicher (Artikel 13 DSGVO)</h2>
          <p>
            Verantwortlicher für die Datenverarbeitung auf dieser Website ist:<br /><br />
            BauTEK e.V. — Bau- und Technologie-Kooperation e.V.<br />
            [INSERT: Straße und Hausnummer]<br />
            [INSERT: PLZ] Berlin, Deutschland<br />
            E-Mail: info@bautek.de
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">2. Erhobene Daten und Zweck</h2>
          <p>Wir erheben und verarbeiten folgende personenbezogene Daten:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li><strong>Registrierungsdaten</strong>: Name, E-Mail-Adresse, Passwort-Hash — für die Erstellung und Verwaltung Ihres Kontos (Art. 6 Abs. 1 lit. b DSGVO)</li>
            <li><strong>Mitgliedschaftsdaten</strong>: Zahlungsinformationen werden über Stripe verarbeitet; wir speichern keine Kartendaten (Art. 6 Abs. 1 lit. b DSGVO)</li>
            <li><strong>Kontaktformulardaten</strong>: Name, E-Mail, Nachrichteninhalt — für die Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. f DSGVO)</li>
            <li><strong>Newsletter</strong>: E-Mail-Adresse — nur mit ausdrücklicher Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, Double Opt-In)</li>
            <li><strong>Server-Logs</strong>: IP-Adresse, Zeitstempel, aufgerufene URLs — für Sicherheit und Fehleranalyse (Art. 6 Abs. 1 lit. f DSGVO), Löschung nach 7 Tagen</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">3. Cookies</h2>
          <p>
            Wir verwenden ausschließlich technisch notwendige Cookies (Session-Cookie für Authentifizierung, Cookie-Einwilligungsspeicherung). Analyse- oder Marketing-Cookies werden nur mit Ihrer ausdrücklichen Einwilligung gesetzt, die Sie jederzeit widerrufen können.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">4. Drittdienstleister</h2>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Stripe</strong> (USA): Zahlungsabwicklung. Datenübertragung auf Basis der EU-Standardvertragsklauseln.</li>
            <li><strong>Resend</strong> (USA): Transaktionale E-Mails. Datenübertragung auf Basis der EU-Standardvertragsklauseln.</li>
            <li><strong>Vercel</strong> (USA): Hosting. Datenübertragung auf Basis der EU-Standardvertragsklauseln.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">5. Ihre Rechte (Artikel 15–21 DSGVO)</h2>
          <p>Sie haben das Recht auf:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Auskunft über Ihre gespeicherten Daten (Art. 15)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16)</li>
            <li>Löschung Ihrer Daten ("Recht auf Vergessenwerden") (Art. 17)</li>
            <li>Einschränkung der Verarbeitung (Art. 18)</li>
            <li>Datenübertragbarkeit (Art. 20)</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21)</li>
          </ul>
          <p className="mt-3">
            Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: <a href="mailto:info@bautek.de" className="text-[var(--color-accent)] hover:underline">info@bautek.de</a>
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">6. Beschwerderecht</h2>
          <p>
            Sie haben das Recht, sich bei der zuständigen Datenschutz-Aufsichtsbehörde zu beschweren. Für Berlin ist dies die Berliner Beauftragte für Datenschutz und Informationsfreiheit.
          </p>
        </section>
      </div>
    </div>
  );
}
