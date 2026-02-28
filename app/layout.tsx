import type { Metadata, Viewport } from 'next'
import { Orbitron, Cinzel } from 'next/font/google'
// import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MCU Nexus | Enter the Marvel Cinematic Universe',
  description: 'An immersive, cinematic digital experience to explore the Marvel Cinematic Universe through interactive timelines, character arcs, and multiverse portals.',
  // icons: {
  //   icon: [
  //     {
  //       url: '/icon-light-32x32.png',
  //       media: '(prefers-color-scheme: light)',
  //     },
  //     {
  //       url: '/icon-dark-32x32.png',
  //       media: '(prefers-color-scheme: dark)',
  //     },
  //     {
  //       url: '/icon.svg',
  //       type: 'image/svg+xml',
  //     },
  //   ],
  //   // apple: '/apple-icon.png',
  // },
}

export const viewport: Viewport = {
  themeColor: '#0a0a1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${cinzel.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {/* <Analytics />  */}
      </body>
    </html>
  )
}
