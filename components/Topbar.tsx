'use client';

import {
  Bell,
  ChevronDown,
  LogOut,
  Search,
  Settings,
  User as UserIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import LangToggle from './LangToggle';
import ThemeToggle from './ThemeToggle';

export default function Topbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // sombreado ao rolar
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // atalho para buscar: tecla "/"
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const signOut = async () => {
    try {
      setSigningOut(true);
      await fetch('/api/auth/signout', { method: 'POST' });
      window.location.href = '/login';
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <header
      className={[
        'sticky top-0 z-40 border-b bg-[var(--bg)] border-[var(--line)] backdrop-blur supports-[backdrop-filter]:bg-[color:var(--bg)_/_0.75]',
        isScrolled ? 'shadow-[0_1px_0_0_var(--line)]' : '',
      ].join(' ')}
      role="banner"
    >
      <div className="mx-auto h-14 px-3 sm:px-4 flex items-center justify-between gap-3">
        {/* Brand + seção esquerda */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="/"
            className="inline-flex items-center gap-2 hover:opacity-90"
            aria-label="Go to dashboard"
          >
            {/* Se tiver um logo, substitua este círculo */}
            {/* <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line)]">
              NT
            </span> */}
            <span className="text-sm font-semibold truncate">NestTest Admin</span>
          </a>

          {/* separador sutil */}
          <span className="hidden sm:inline-block h-4 w-px bg-[var(--line)]" />

          {/* Campo de busca (desktop) */}
          <div className="hidden md:flex items-center gap-2 min-w-[280px] lg:min-w-[360px]">
            <div className="relative w-full">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]" />
              <input
                ref={searchRef}
                type="search"
                placeholder="Search…"
                aria-label="Search"
                className="w-full h-9 pl-8 pr-14 rounded-md border border-[var(--line)] bg-[var(--bg)] outline-none focus:border-current"
              />
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded border border-[var(--line)] text-[var(--muted)]">
                /
              </kbd>
            </div>
          </div>
        </div>

        {/* Ações à direita */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Busca no mobile */}
          <button
            className="md:hidden btn btn-outline inline-flex items-center gap-2"
            aria-label="Open search"
            onClick={() => searchRef.current?.focus()}
          >
            <Search className="h-4 w-4" />
          </button>

          <LangToggle />
          <ThemeToggle />

          {/* Notificações */}
          <button
            className="btn btn-outline relative"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            {/* badge opcional */}
            <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-current text-[10px] leading-4 text-[var(--bg)] text-center">
              3
            </span>
          </button>

          {/* Menu do usuário */}
          <div className="relative">
            <button
              className="btn btn-outline inline-flex items-center gap-2"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--line)]">
                <UserIcon className="h-3.5 w-3.5" />
              </span>
              <span className="hidden sm:inline">Admin</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label="User menu"
                className="absolute right-0 mt-2 w-48 rounded-md border border-[var(--line)] bg-[var(--bg)] shadow-lg overflow-hidden"
                onMouseLeave={() => setMenuOpen(false)}
              >
                <a
                  href="/account"
                  role="menuitem"
                  className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-[color:var(--bg)_/_0.6]"
                >
                  <UserIcon className="h-4 w-4" />
                  Profile
                </a>
                <a
                  href="/settings"
                  role="menuitem"
                  className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-[color:var(--bg)_/_0.6]"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </a>
                <button
                  role="menuitem"
                  className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-[color:var(--bg)_/_0.6] disabled:opacity-60"
                  onClick={signOut}
                  disabled={signingOut}
                >
                  <LogOut className="h-4 w-4" />
                  {signingOut ? 'Signing out…' : 'Sign out'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
