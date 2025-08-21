'use client';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';



const items = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/shipments', label: 'Shipments', icon: '📦' },
  { href: '/providers', label: 'Providers', icon: '🚚' },
  { href: '/alerts', label: 'Alerts', icon: '🔔' },
  { href: '/users', label: 'Users', icon: '👥' },
  { href: '/settings', label: 'Settings', icon: '⚙️' },
  { href: '/orders', label: 'Orders', icon: '📦' },
  { href: '/newOrder', label: 'New Order', icon: '➕' }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen } = { sidebarOpen: true }; // static open for simplicity
  return (
    <aside className={clsx("transition-all duration-300 border-r border-[var(--line)] bg-[var(--bg)]", sidebarOpen ? "w-64" : "w-[4.25rem]")}>
      <div className="p-3 font-extrabold text-primary flex items-center gap-2">
        <div className="size-8 rounded-xl bg-gradient-to-br from-primary to-accent text-white grid place-items-center">N</div>
        {sidebarOpen && <span>NestTest</span>}
      </div>
      <nav className="px-2 space-y-1">
        {items.map(it => {
          const active = pathname.startsWith(it.href);
          return (
            <Link key={it.href} href={it.href} className={clsx("sidebar-link", active && "active")}>
              <span>{it.icon}</span> {sidebarOpen && <span>{it.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
