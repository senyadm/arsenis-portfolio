import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Arsenis Mezentsev — Digital Project Manager & SEO Strategist',
  description:
    'Portfolio of Arsenis Mezentsev — Digital Project Manager, SEO Strategist, and Technical Coordinator based in Vienna, Austria.',
  keywords: ['project manager', 'SEO strategist', 'technical coordinator', 'Vienna', 'Next.js'],
  openGraph: {
    title: 'Arsenis Mezentsev',
    description: 'Digital Project Manager · SEO Strategist · Technical Coordinator',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-surface text-text-primary font-body antialiased">
        {children}
      </body>
    </html>
  )
}
