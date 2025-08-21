'use client';

import { Languages } from 'lucide-react';
import { useEffect } from 'react';

import { ensureI18n } from '@/lib/i18n';
import { useUI } from '@/lib/store/ui';

export default function LangToggle() {
  const lang = useUI((s) => s.lang);
  const setLang = useUI((s) => s.setLang);

  useEffect(() => {
    ensureI18n(lang);
  }, [lang]);

  const options = [
    { code: 'en', label: 'EN' },
    { code: 'es', label: 'ES' },
  ] as const;

  return (
    <div
      role="radiogroup"
      aria-label="Toggle language"
      className="inline-flex items-center gap-1"
    >
      <span className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--muted)]">
        <Languages className="h-4 w-4" />
      </span>

      <div className="inline-flex rounded-md border border-[var(--line)] overflow-hidden">
        {options.map((opt, i) => {
          const active = lang === opt.code;
          return (
            <button
              key={opt.code}
              role="radio"
              aria-checked={active}
              aria-label={`Set language to ${opt.label}`}
              onClick={() => setLang(opt.code)}
              className={[
                'h-9 px-3 text-sm outline-none',
                'transition-colors',
                active
                  ? 'bg-[color:var(--bg)_/_0.6]'
                  : 'hover:bg-[color:var(--bg)_/_0.4] text-[var(--muted)]',
                i > 0 ? 'border-l border-[var(--line)]' : '',
              ].join(' ')}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
