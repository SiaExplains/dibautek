'use client';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 320, key: 'members' },
  { value: 48, key: 'events' },
  { value: 12, key: 'projects' },
  { value: 2, key: 'countries' },
];

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = Math.ceil(target / 40);
      const interval = setInterval(() => {
        start = Math.min(start + step, target);
        setCount(start);
        if (start >= target) clearInterval(interval);
      }, 30);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}</span>;
}

export default function StatsBar() {
  const t = useTranslations('home.stats');

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, key }) => (
          <div key={key}>
            <p className="text-4xl md:text-5xl font-bold text-[var(--color-accent)]">
              <Counter target={value} />
              {key === 'members' ? '+' : ''}
            </p>
            <p className="mt-2 text-sm text-[var(--color-muted)] font-medium uppercase tracking-wider">
              {t(key as 'members' | 'events' | 'projects' | 'countries')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
