import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import CookieBanner from '@/components/CookieBanner'
import ScrollToTop from '@/components/ScrollToTop'
import { SITE_CONFIG } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL('https://orebol.com'),
  title: {
    default: 'Orebol | Equipamiento Comercial para Hostelería en Jerez de la Frontera',
    template: '%s | Orebol - Equipamiento Hostelería Jerez',
  },
  description:
    'Orebol: más de 30 años equipando negocios en Jerez de la Frontera y la provincia de Cádiz. Venta y reparación de maquinaria de hostelería, balanzas, TPV, cocinas industriales y equipos de frío. Distribuidores oficiales Zanussi, Teka, GE y Magriñá.',
  keywords: [
    'equipamiento hostelería Jerez',
    'maquinaria hostelería Cádiz',
    'cortadoras fiambre Jerez',
    'balanzas comerciales Jerez',
    'cocinas industriales Cádiz',
    'equipos frío hostelería',
    'Orebol Jerez',
    'TPV registradoras Jerez',
    'reparación maquinaria hostelería',
    'Zanussi distribuidor Jerez',
    'Teka distribuidor Cádiz',
  ],
  authors: [{ name: 'Equipamiento Comercial Orebol' }],
  creator: 'Orebol',
  publisher: 'Orebol',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://orebol.com',
    siteName: 'Orebol - Equipamiento Comercial',
    title: 'Orebol | Equipamiento Comercial para Hostelería en Jerez de la Frontera',
    description:
      'Venta y reparación de maquinaria de hostelería en Jerez de la Frontera. Distribuidores oficiales Zanussi, Teka, General Electric y Magriñá.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Orebol - Equipamiento Comercial Jerez' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orebol | Equipamiento Comercial Hostelería Jerez',
    description: 'Más de 30 años equipando negocios en Cádiz. Maquinaria hostelería, balanzas, TPV y mucho más.',
  },
  alternates: {
    canonical: 'https://orebol.com',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://orebol.com/#business',
  name: SITE_CONFIG.name,
  url: 'https://orebol.com',
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  description:
    'Venta y reparación de maquinaria comercial para hostelería y comercio en Jerez de la Frontera, Cádiz.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.province,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 36.6866,
    longitude: -6.1363,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '14:00',
    },
  ],
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  areaServed: [
    { '@type': 'City', name: 'Jerez de la Frontera' },
    { '@type': 'AdministrativeArea', name: 'Cádiz' },
    { '@type': 'AdministrativeArea', name: 'Andalucía' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Equipamiento Comercial para Hostelería',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Venta de Maquinaria de Hostelería' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Reparación de Maquinaria' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Control Metrológico' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Instalación y Mantenimiento' } },
    ],
  },
  brand: [
    { '@type': 'Brand', name: 'Zanussi' },
    { '@type': 'Brand', name: 'General Electric' },
    { '@type': 'Brand', name: 'Teka' },
    { '@type': 'Brand', name: 'Magriñá' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
        <ScrollToTop />
      </body>
    </html>
  )
}
