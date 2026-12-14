import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ea580c',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://timer.itbooster.com.br'),
  title: {
    default: 'TimerFacil - Cronometro, Timer e Relogio Online Gratis',
    template: '%s | TimerFacil',
  },
  description: 'Cronometro online, timer Pomodoro, contagem regressiva, relogio mundial, alarme e calculadora de horas. 100% gratis, sem cadastro, direto no navegador.',
  keywords: ['cronometro online', 'timer pomodoro', 'contagem regressiva', 'relogio mundial', 'alarme online', 'calculadora de horas', 'timer online gratis'],
  icons: { icon: '/favicon.svg' },
  authors: [{ name: 'TimerFacil' }],
  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'TimerFacil',
    title: 'TimerFacil - Cronometro, Timer e Relogio Online Gratis',
    description: 'Ferramentas de tempo online gratuitas. Cronometro, Pomodoro, contagem regressiva e mais.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TimerFacil - Cronometro e Timer Online Gratis',
    description: 'Ferramentas de tempo online gratuitas e sem cadastro.',
  },
  alternates: {
    canonical: 'https://timer.itbooster.com.br',
    languages: { 'pt-BR': 'https://timer.itbooster.com.br' },
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'TimerFacil',
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TimerFacil',
  url: 'https://timer.itbooster.com.br',
  description: 'Ferramentas de tempo online gratuitas',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
