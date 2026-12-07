import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://arcsolucoesintegradas.com.br'),
  title: 'ARC Soluções Integradas | Segurança Eletrônica Corporativa',
  description: 'Especialistas em CFTV Corporativo, Controle de Acesso, Antenas Antifurto e Manutenção Preventiva para Redes Varejistas e Empresas em nível nacional.',
  openGraph: {
    title: 'ARC Soluções Integradas | Segurança Corporativa',
    description: 'Implantação, manutenção e suporte técnico com cobertura nacional e atendimento especializado para empresas e varejo.',
    url: 'https://arcsolucoesintegradas.com.br',
    siteName: 'ARC Soluções Integradas',
    locale: 'pt_BR',
    type: 'website',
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
};

// Região atendida pela operação (matriz Guarulhos + filial São José dos Campos)
const AREA_SERVED = [
  'São José dos Campos',
  'Guarulhos',
  'Guararema',
  'Santa Isabel',
  'Aparecida',
  'Jacareí',
  'Taubaté',
  'Caçapava',
  'Pindamonhangaba',
  'Guaratinguetá',
  'Lorena',
  'Mogi das Cruzes',
  'Suzano',
  'Arujá',
  'Itaquaquecetuba',
  'Poá',
  'Ferraz de Vasconcelos',
  'Biritiba Mirim',
  'Salesópolis',
  'Igaratá',
  'Monteiro Lobato',
  'Roseira',
  'Potim',
  'Cachoeira Paulista',
  'Cruzeiro',
  'Queluz',
  'Lavrinhas',
  'Bananal',
  'São José do Barreiro',
  'Areias',
  'Silveiras',
  'Cunha',
  'Tremembé',
];

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://arcsolucoesintegradas.com.br/#organization',
  name: 'ARC Soluções Integradas',
  url: 'https://arcsolucoesintegradas.com.br',
  logo: 'https://arcsolucoesintegradas.com.br/images/logo_arc.png',
  email: 'arcsolucoesintegradas@gmail.com',
  telephone: '+55-11-97309-8174',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Alameda Yayá',
    addressLocality: 'Guarulhos',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  areaServed: AREA_SERVED.map((name) => ({ '@type': 'City', name })),
};

const branchSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://arcsolucoesintegradas.com.br/#filial-sao-jose-dos-campos',
  name: 'ARC Soluções Integradas - Filial São José dos Campos',
  url: 'https://arcsolucoesintegradas.com.br',
  telephone: '+55-11-97309-8174',
  parentOrganization: { '@id': 'https://arcsolucoesintegradas.com.br/#organization' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'São José dos Campos',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  areaServed: AREA_SERVED.map((name) => ({ '@type': 'City', name })),
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(branchSchema) }}
        />
        <Header />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
        
        {/* WhatsApp Floating Button */}
        <a 
          href="https://wa.me/5511973098174" 
          target="_blank" 
          rel="noreferrer"
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            backgroundColor: '#25D366',
            color: 'white',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
            zIndex: 9999,
            transition: 'transform 0.3s ease'
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
        </a>
      </body>
    </html>
  );
}
