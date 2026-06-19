import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('about') };
}

const board = [
  { name: 'Dr. Parisa Ahmadi', role: 'Vorsitzende (Chair)', org: 'TU Berlin' },
  { name: 'Dipl.-Ing. Klaus Weber', role: 'Stellvertretender Vorsitzender', org: 'Hochtief AG' },
  { name: 'Prof. Reza Shahbazi', role: 'Schatzmeister', org: 'Sharif University of Technology' },
];

const values = [
  { title: 'Engineering Precision', body: 'We apply the same rigor to our programs that our members apply to their structures.' },
  { title: 'Cultural Bridge', body: 'We celebrate both German and Iranian engineering traditions — finding strength in their differences.' },
  { title: 'Open Knowledge', body: 'Research and expertise should flow freely across borders, benefiting practitioners everywhere.' },
  { title: 'Long-term Thinking', body: 'We build careers and collaborations that outlast any single event or project.' },
];

export default async function AboutPage() {
  return (
    <div id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold mb-6">About BauTEK e.V.</h1>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Mission & Vision</h2>
        <p className="text-[var(--color-muted)] text-lg leading-relaxed mb-4">
          BauTEK e.V. (Bau- und Technologie-Kooperation e.V.) is a registered German nonprofit association dedicated to fostering collaboration between German and Iranian professionals in engineering, architecture, technology, and research.
        </p>
        <p className="text-[var(--color-muted)] text-lg leading-relaxed">
          Our vision is a world where geographic and political distance does not limit the flow of knowledge and technical expertise — where an engineer in Tehran and one in Berlin can collaborate as naturally as if they shared an office.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v) => (
            <div key={v.title} className="p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <h3 className="font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Board & Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {board.map((member) => (
            <div key={member.name} className="text-center p-6 rounded-xl border border-[var(--color-border)]">
              <div className="w-16 h-16 rounded-full bg-[var(--color-surface)] mx-auto mb-3" />
              <p className="font-semibold">{member.name}</p>
              <p className="text-sm text-[var(--color-accent)] mt-0.5">{member.role}</p>
              <p className="text-xs text-[var(--color-muted)] mt-1">{member.org}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">History</h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          BauTEK e.V. was founded in 2023 by a group of German and Iranian engineers who met during a joint research symposium at TU Berlin. What began as informal knowledge sharing meetings in Berlin cafés evolved into a formal association, registered in the Vereinsregister Berlin-Charlottenburg. The association held its first public event — a BIM workshop — in Spring 2024, and has grown steadily since.
        </p>
      </section>
    </div>
  );
}
