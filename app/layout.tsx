import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ALQIS — We show you the reasoning, not just the conclusion.',
  description: 'ALQIS explains why stocks move — confidence score, counterevidence, and what would change the read. Launching July 7.',
  openGraph: {
    title: 'ALQIS',
    description: 'We show you the reasoning, not just the conclusion.',
    url: 'https://launch.alqisapp.com',
    siteName: 'ALQIS',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ALQIS',
    description: 'We show you the reasoning, not just the conclusion.',
  },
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