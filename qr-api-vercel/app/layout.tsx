import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'QR via API — Vercel',
  description: 'Generate QR codes via API backend',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
