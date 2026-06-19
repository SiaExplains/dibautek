import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'impressum' });
  return { title: t('title') };
}

export default async function ImpressumPage() {
  const t = await getTranslations('impressum');

  return (
    <div id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold mb-2">Angaben gemäß § 5 TMG</h2>
          <p>
            BauTEK e.V. — Bau- und Technologie-Kooperation e.V.<br />
            [INSERT: Straße und Hausnummer]<br />
            [INSERT: PLZ] Berlin<br />
            Deutschland
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Vereinsregister</h2>
          <p>
            Registergericht: Amtsgericht Berlin-Charlottenburg<br />
            Registernummer: [INSERT: Vereinsregisternummer]
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Vertreten durch den Vorstand</h2>
          <p>
            Vorsitzende: [INSERT: Name der/des Vorsitzenden]<br />
            Stellvertretender Vorsitzender: [INSERT: Name]<br />
            Schatzmeister: [INSERT: Name]
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Kontakt</h2>
          <p>
            E-Mail: info@bautek.de<br />
            Telefon: [INSERT: Telefonnummer]
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Inhaltlich Verantwortlicher gemäß § 18 Abs. 2 MStV</h2>
          <p>
            [INSERT: Name]<br />
            [INSERT: Anschrift]
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
        </section>
      </div>
    </div>
  );
}
