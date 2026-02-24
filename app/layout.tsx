import type { Metadata } from 'next'
import './styles/globals.css'
import { ThemeProvider } from './lib/theme-provider'
import { RootLayoutClient } from './components/RootLayoutClient'

export const metadata: Metadata = {
  title: 'Sparkle Portfolio',
  description: 'A personal portfolio website showcasing my projects and skills',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sparkleportfolio.dev',
    siteName: 'Sparkle Portfolio',
    title: 'Sparkle Portfolio',
    description: 'A personal portfolio website showcasing my projects and skills',
    images: [
      {
        url: 'https://sparkleportfolio.dev/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-50 transition-colors duration-300">
        <ThemeProvider>
          <RootLayoutClient>{children}</RootLayoutClient>
        </ThemeProvider>
      </body>
    </html>
  )
}
