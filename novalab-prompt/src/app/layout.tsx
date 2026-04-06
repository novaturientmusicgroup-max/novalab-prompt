import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NovaLAB Suno Prompt Engine — ViAM',
  description: 'AI Music Derivative Engine — Tạo prompt chuyển đổi bài nhạc phái sinh chuẩn NovaLAB',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, padding: 0, background: '#0d0b08' }}>
        {children}
      </body>
    </html>
  )
}
