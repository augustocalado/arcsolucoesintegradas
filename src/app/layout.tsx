import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { areaServed, site } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Instalação elétrica, manutenção e SPDA`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'instalação elétrica',
    'manutenção elétrica',
    'SPDA',
    'para-raios',
    'aterramento',
    'quadro de distribuição',
    'eletricista em Guarulhos',
    'eletricista em São José dos Campos',
    'baixa tensão',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${site.name} | Instalação elétrica, manutenção e SPDA`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: `${site.name} | Instalação elétrica, manutenção e SPDA`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'xZF6j7nTZKJvBGJ77onOOXsdeHjbaJvDrgXXkG-w11E',
  },
  category: 'Serviços elétricos',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#081426',
  colorScheme: 'light',
};

const electricianSchema = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: site.phone.tel,
  email: site.email,
  image: `${site.url}/opengraph-image`,
  priceRange: '$$',
  knowsAbout: [
    'Instalação elétrica de baixa tensão',
    'Manutenção elétrica preventiva e corretiva',
    'SPDA — proteção contra descargas atmosféricas',
    'Aterramento e proteção contra surtos',
    'Quadros de distribuição e QGBT',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: site.address.country,
  },
  areaServed: areaServed.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  sameAs: [site.social.instagram, site.social.linkedin].filter(Boolean),
};

const branchSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.url}/#filial-sao-jose-dos-campos`,
  name: `${site.name} — Filial São José dos Campos`,
  url: site.url,
  telephone: site.phone.tel,
  parentOrganization: { '@id': `${site.url}/#organization` },
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.branch.city,
    addressRegion: site.branch.state,
    addressCountry: site.branch.country,
  },
  areaServed: areaServed.map((name) => ({ '@type': 'City', name })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(electricianSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(branchSchema) }}
        />
        <Header />
        <main style={{ minHeight: '100vh' }}>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
