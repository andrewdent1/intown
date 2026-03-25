import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'intown — every city. always in town.',
  description: 'Discover viral Instagram and TikTok spots across New York City, mapped live.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ height: '100vh', width: '100vw', overflow: 'hidden' }}>
        {children}
      </body>
    </html>
  )
}
