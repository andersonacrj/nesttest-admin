'use client';
import ThemeToggle from './ThemeToggle';
import LangToggle from './LangToggle';

export default function Topbar() {
  const signOut = async () => {
    await fetch('/api/auth/signout', { method: 'POST' });
    window.location.href = '/login';
  };
  return (
    <header className="h-14 sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="h-full mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[var(--muted)]">NestTest Admin</span>
        </div>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <button className="btn btn-outline" onClick={signOut}>Sign out</button>
        </div>
      </div>
    </header>
  );
}
