import type { Metadata, Viewport } from 'next'
import { Big_Shoulders, Caveat, Hanken_Grotesk } from 'next/font/google'
import { MobileActionBar } from '@/components/site/mobile-action-bar'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import './globals.css'

const display = Big_Shoulders({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
})

const body = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

const note = Caveat({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-note',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'DAY ONE Fitness | Neighbourhood gym in Panchkula',
  description:
    'Neighbourhood strength and conditioning gym at SCO 118, Sector 20, Panchkula serving Panchkula, Chandigarh and Mohali. 90-day programmes, transparent prices and real timings.',
  robots: { index: false, follow: false },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#121315',
  colorScheme: 'dark light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${note.variable} bg-floor`}
    >
      <body suppressHydrationWarning>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  )
}
