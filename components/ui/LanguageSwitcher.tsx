'use client';
import { usePathname, useRouter } from '@/i18n/navigation';
import { localeNames, locales } from '@/i18n/config';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function switchLocale(next: string) {
    router.replace(pathname, { locale: next });
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-1.5 rounded border border-[var(--color-border)] text-sm hover:bg-[var(--color-surface)] transition-colors"
        aria-label="Switch language"
      >
        {localeNames[locale as keyof typeof localeNames]}
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute top-full mt-1 end-0 w-36 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] shadow-lg z-50">
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => switchLocale(l)}
              className={`w-full text-start px-4 py-2 text-sm hover:bg-[var(--color-surface)] transition-colors ${
                l === locale ? 'font-semibold text-[var(--color-accent)]' : ''
              }`}
            >
              {localeNames[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
