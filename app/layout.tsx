import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prachi - Your AI Assistant',
  description: 'Personal AI Assistant with TARS-like humor',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
