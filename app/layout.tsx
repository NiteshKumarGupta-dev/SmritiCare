import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Noto_Sans, Noto_Sans_Bengali, Noto_Sans_Devanagari } from 'next/font/google'
import type React from 'react'
import { AppProvider } from '@/components/app-provider'
import { AppShell } from '@/components/app-shell'
import './globals.css'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const body = Noto_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['500', '700'],
  variable: '--font-bengali',
  display: 'swap',
})

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '700'],
  variable: '--font-devanagari',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SmritiCare — Memory care companion for North East India',
  description:
    'SmritiCare is an AI-powered cognitive gaming and memory assistance companion built for elderly dementia patients across Assam, Meghalaya, Manipur, Mizoram and Nagaland — with a dignified patient mode and a clinical-grade caregiver dashboard.',
  generator: 'v0.app',
  applicationName: 'SmritiCare',
  keywords: [
    'dementia care',
    'cognitive games',
    'elderly accessibility',
    'North East India',
    'memory assistance',
    'caregiver dashboard',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  initialScale: 1,
  width: 'device-width',
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6efdf' },
    { media: '(prefers-color-scheme: dark)', color: '#16130e' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${display.variable} ${body.variable} ${bengali.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
