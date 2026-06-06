// =============================================
// POLIS - ROOT LAYOUT
// =============================================
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'POLIS — Universal Resolution Network',
  description: 'Report any problem. AI routes it to the right resolver. Track it to resolution.',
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
