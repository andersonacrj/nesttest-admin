import ThemeProvider from '@/components/ThemeProvider';
import QueryProvider from '@/components/QueryProvider';
import '@/app/globals.css';

export const metadata = { title: 'NestTest Admin', description: 'Track provider shipments across the U.S.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body><ThemeProvider><QueryProvider>{children}</QueryProvider></ThemeProvider></body></html>
  );
}
