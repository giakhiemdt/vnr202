import type { Metadata } from 'next'
import { Noto_Serif, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _notoSerif = Noto_Serif({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const _inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: 'Chuyển hướng chiến lược 1936-1939 | Lịch sử Đảng',
  description: 'Sự chuyển hướng chiến lược của Đảng giai đoạn 1936-1939 - Biểu hiện của tư duy nắm bắt thời cơ, linh hoạt phương pháp cách mạng',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
