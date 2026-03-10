import type { Metadata, Viewport } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CartProvider } from '@/hooks/use-cart'
import { AuthProvider } from '@/hooks/use-auth'
import { ReservationsProvider } from '@/hooks/use-reservations'
import './globals.css'

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins'
});

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: {
    default: 'Botola Ticket - Réservez vos billets pour la Botola Pro',
    template: '%s | Botola Ticket'
  },
  description: 'Plateforme officielle de billetterie pour la Botola Pro Inwi. Réservez vos places pour les matchs du championnat marocain de football.',
  keywords: ['botola', 'botola pro', 'football marocain', 'billets', 'matchs', 'wydad', 'raja', 'tickets'],
}

export const viewport: Viewport = {
  themeColor: '#1a472a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <AuthProvider>
          <CartProvider>
            <ReservationsProvider>
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </ReservationsProvider>
          </CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
