
import type { Metadata } from 'next';
import Link from 'next/link';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Portfolio - Nguyễn Võ Hoàng Phúc',
    template: '%s | Hoàng Phúc',
  },
  description:
    'Portfolio cá nhân về Vật lý, IoT, hệ thống nhúng và phát triển web.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <div className="flex min-h-screen flex-col">
            <header className="border-b">
              <nav
                aria-label="Điều hướng chính"
                className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4"
              >
                <Link href="/" className="font-bold">
                  Portfolio
                </Link>

                <Link href="/">Trang chủ</Link>
                <Link href="/about">Giới thiệu</Link>
                <Link href="/projects">Dự án</Link>

                <div className="ml-auto">
                  <ThemeToggle />
                </div>
              </nav>
            </header>

            <div className="flex-1">
              {children}
            </div>

            <footer className="border-t p-6 text-center text-sm">
              © 2026 Nguyễn Võ Hoàng Phúc.
              Portfolio v3 – Next.js.
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
