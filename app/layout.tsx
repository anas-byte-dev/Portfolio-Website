import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

const siteUrl = 'https://anas-sidd-portfolio.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Anas Siddiqui — Software Engineer (Java, Spring Boot, React)',
  description:
    'Portfolio of Anas Siddiqui — 2026 B.Tech CSE (Cyber Security) graduate building backend APIs and full-stack apps with Java, Spring Boot, PostgreSQL, and React 19.',
  keywords: [
    'Anas Siddiqui',
    'Software Engineer',
    'Java Developer',
    'Spring Boot',
    'Full Stack Developer',
    'React 19',
    'PostgreSQL',
    'MySQL',
    'Portfolio',
  ],
  authors: [{ name: 'Anas Siddiqui' }],
  icons: {
    icon: '/favicon-round.png',
    shortcut: '/favicon-round.png',
    apple: '/favicon-round.png',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Anas Siddiqui — Software Engineer',
    description:
      'Software Engineer building backend systems and full-stack web apps with Java, Spring Boot, PostgreSQL, and React 19.',
    siteName: 'Anas Siddiqui',
    images: ['/favicon-round.png'],
  },
  twitter: {
    card: 'summary',
    title: 'Anas Siddiqui — Software Engineer',
    description:
      'Software Engineer building backend systems and full-stack web apps with Java, Spring Boot, PostgreSQL, and React 19.',
    images: ['/favicon-round.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: 'dark light',
  themeColor: '#0a0a0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
