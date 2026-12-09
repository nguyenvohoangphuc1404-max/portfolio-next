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
          defaultTheme="dark"
          enableSystem
        >
          <div className="flex min-h-screen flex-col">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3">Chuyển đến nội dung</a>
            <header className="sticky top-0 z-40 border-b bg-card">
              <nav
                aria-label="Điều hướng chính"
                className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4"
              >
                <Link href="/" className="hp-accent mr-2 font-mono text-lg font-bold">
                  HP.DEV
                </Link>

                <Link href="/">Trang chủ</Link>
                <Link href="/about">Giới thiệu</Link>
                <Link href="/projects">Dự án</Link>
                <div className="ml-auto">
                  <ThemeToggle />
                </div>
              </nav>
            </header>

            <div id="main-content" className="flex-1">
              {children}
            </div>

            <footer className="border-t bg-card p-6 text-center text-sm text-muted-foreground">
              © 2026 Nguyễn Võ Hoàng Phúc.
              Portfolio v3 – Next.js.
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
