import type { Metadata } from 'next';
import './globals.css';

/**
 * Metadata for the website
 * SEO: Thông tin meta cho công cụ tìm kiếm
 */
export const metadata: Metadata = {
  title: 'Hello World',
  description: 'A simple Hello World website built with Next.js and pure CSS',
  viewport: 'width=device-width, initial-scale=1.0',
};

/**
 * Root Layout Component
 * Đây là layout chính cho toàn bộ ứng dụng
 * Tất cả các trang sẽ được render bên trong {children}
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
