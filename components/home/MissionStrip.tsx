import { useTranslations } from 'next-intl';
import { Lightbulb, Globe, Users } from 'lucide-react';

const values = [
  {
    Icon: Globe,
    titleKey: 'Knowledge Transfer',
    descKey: 'Sharing expertise between German and Iranian engineering communities through structured programs and peer exchange.',
  },
  {
    Icon: Lightbulb,
    titleKey: 'Innovation',
    descKey: 'Bridging BIM, AI, and sustainable design practices across cultures to drive next-generation engineering solutions.',
  },
  {
    Icon: Users,
    titleKey: 'Collaboration',
    descKey: 'Building lasting professional networks that foster joint research, co-authored publications, and shared projects.',
  },
];

export default function MissionStrip() {
  const t = useTranslations('home.mission');

  return (
    <section className="py-20 px-4 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
          <p className="mt-4 text-[var(--color-muted)] text-lg leading-relaxed">{t('body')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map(({ Icon, titleKey, descKey }) => (
            <div key={titleKey} className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center">
                <Icon size={20} className="text-[var(--color-accent)]" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{titleKey}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{descKey}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
