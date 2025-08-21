'use client';
import { ensureI18n } from '@/lib/i18n';
import { useEffect } from 'react';
import { useUI } from '@/lib/store/ui';

export default function LangToggle(){
  const lang = useUI(s => s.lang);
  const setLang = useUI(s => s.setLang);
  useEffect(()=> { ensureI18n(lang); }, [lang]);
  return (
    <button className="btn btn-outline" onClick={()=> setLang(lang === 'en' ? 'es' : 'en')} aria-label="Toggle language">
      {lang.toUpperCase()}
    </button>
  );
}
