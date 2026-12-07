import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { notFound } from 'next/navigation';
import { seoPages } from '@/data/seo-pages';

// SEO data for each targeted page

export function generateStaticParams() {
  return Object.keys(seoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await params;
  const pageData = seoPages[p.slug];
  
  if (!pageData) {
    return { title: 'Serviço não encontrado' };
  }

  return {
    title: pageData.title,
    description: pageData.desc,
    keywords: pageData.keywords,
  };
}

export default async function ServiceSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await params;
  const pageData = seoPages[p.slug];

  if (!pageData) {
    notFound();
  }

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": pageData.schema,
    "name": pageData.h1,
    "provider": {
      "@type": "LocalBusiness",
      "name": "C5S Security",
      "image": "https://c5s.com.br/logo.png"
    },
    "description": pageData.desc
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      
      {/* Service Hero Banner */}
      <section className="section-padding" style={{ 
        paddingTop: '9rem',
        background: pageData.heroImage ? `url(${pageData.heroImage}) no-repeat fixed` : 'linear-gradient(135deg, var(--c-dark-blue) 0%, var(--c-blue-accent) 100%)',
        backgroundPosition: pageData.heroPosition || 'center',
        backgroundSize: pageData.heroSize || 'cover',
        position: 'relative', 
        overflow: 'hidden' 
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: pageData.heroImage ? 'linear-gradient(to right, rgba(10, 25, 47, 0.95) 0%, rgba(10, 25, 47, 0.6) 100%)' : 'radial-gradient(circle at right, rgba(0, 86, 210, 0.4) 0%, transparent 60%)', zIndex: 0 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '800px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', borderRadius: '30px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '1.5rem', color: 'var(--c-white)', fontSize: '0.875rem', fontWeight: 600 }}>
              <ShieldCheck size={16} color="var(--c-neon-blue)" /> Serviço Especializado
            </div>
            <h1 style={{ marginBottom: '1.5rem', color: 'var(--c-white)' }}>{pageData.h1}</h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem', lineHeight: 1.8 }}>{pageData.subtitle}</p>
            
            <Link href="/orcamento" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
              Solicitar Orçamento Agora <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: 'var(--c-white)' }}>
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ width: '30px', height: '2px', background: 'var(--c-blue-primary)' }}></span>
                <span style={{ color: 'var(--c-blue-primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.875rem' }}>Diferencial C5S</span>
              </div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--c-dark-blue)' }}>{pageData.aboutTitle}</h2>
              <p style={{ color: 'var(--c-metallic)', marginBottom: '2rem', lineHeight: 1.8, fontSize: '1.125rem' }}>
                {pageData.aboutText}
              </p>
              
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {pageData.features.map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 color="var(--c-blue-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--c-dark-blue)', fontSize: '1.125rem', fontWeight: 500 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="premium-card" style={{ padding: '3.5rem', borderTop: '4px solid var(--c-blue-primary)' }}>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--c-dark-blue)' }}>Benefícios do Serviço</h3>
              <p style={{ color: 'var(--c-metallic)', marginBottom: '2.5rem', fontSize: '1.125rem', lineHeight: 1.6 }}>Aumente a segurança e otimize sua operação reduzindo custos com prevenção de perdas eficiente.</p>
              
              <div style={{ padding: '2rem', background: 'var(--c-bg-light)', borderRadius: '12px', border: '1px solid var(--c-border-light)' }}>
                <strong style={{ color: 'var(--c-dark-blue)', display: 'block', marginBottom: '0.75rem', fontSize: '1.125rem' }}>Dúvidas frequentes:</strong>
                <p style={{ color: 'var(--c-metallic)', fontSize: '1rem', lineHeight: 1.6 }}>Qual o tempo de implantação? Como funciona a garantia e o SLA? Fale com um de nossos consultores para entender todos os detalhes operacionais e técnicos do projeto.</p>
              </div>

              <Link href="https://wa.me/5511998937891" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display: 'flex', marginTop: '2rem', width: '100%', justifyContent: 'center', fontSize: '1.125rem', padding: '1rem' }}>
                Falar com Especialista agora
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
