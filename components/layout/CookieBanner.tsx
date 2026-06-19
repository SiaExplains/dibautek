'use client';
import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem('cookie-consent', 'all');
    setVisible(false);
  }

  function reject() {
    localStorage.setItem('cookie-consent', 'essential');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 bg-[var(--color-surface)] border-t border-[var(--color-border)] shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
        <p className="text-sm text-[var(--color-muted)] max-w-2xl">
          We use cookies to improve your experience. Essential cookies are always active.
          Analytics cookies help us understand how visitors use our site.
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={reject}
            className="px-4 py-2 text-sm rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-border)] transition-colors"
          >
            Reject Non-Essential
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 text-sm rounded-lg bg-[var(--color-accent)] text-white hover:bg-sky-700 transition-colors font-medium"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
