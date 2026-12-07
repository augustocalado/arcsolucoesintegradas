import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, ArrowRight, CheckCircle2, ShieldCheck, Clock, Navigation } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { cidadesAtendimento, cidadesPorSlug, servicosPorHref } from '@/data/atendimento';

const BASE_URL = 'https://arcsolucoesintegradas.com.br';

type Props = { params: Promise<{ cidade: string }> };

export function generateStaticParams() {
  return cidadesAtendimento.map((cidade) => ({ cidade: cidade.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cidade: slug } = await params;
  const cidade = cidadesPorSlug[slug];

  if (!cidade) {
    return { title: 'Cidade não encontrada' };
  }

  return {
    title: cidade.title,
    description: cidade.description,
    alternates: { canonical: `/atendimento/${cidade.slug}` },
    openGraph: {
      title: cidade.title,
      description: cidade.description,
      url: `${BASE_URL}/atendimento/${cidade.slug}`,
      siteName: 'ARC Soluções Integradas',
      locale: 'pt_BR',
      type: 'website',
    },
  };
}

export default async function CidadeAtendimentoPage({ params }: Props) {
  const { cidade: slug } = await params;
  const cidade = cidadesPorSlug[slug];

  if (!cidade) {
    notFound();
  }

  const whatsappHref = `https://wa.me/5511973098174?text=${encodeURIComponent(
    `Olá! Preciso de um orçamento de segurança eletrônica em ${cidade.nome}.`
  )}`;

  const outrasCidades = cidadesAtendimento.filter((item) => item.slug !== cidade.slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Segurança Eletrônica em ${cidade.nome}`,
    serviceType: 'Instalação de segurança eletrônica, CFTV, controle de acesso e automação',
    description: cidade.description,
    areaServed: {
      '@type': 'City',
      name: cidade.nome,
      containedInPlace: { '@type': 'State', name: cidade.uf },
    },
    provider: { '@id': `${BASE_URL}/#organization` },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cidade.faq.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: item.resposta },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Atendimento', item: `${BASE_URL}/atendimento` },
      {
        '@type': 'ListItem',
        position: 3,
        name: cidade.nome,
        item: `${BASE_URL}/atendimento/${cidade.slug}`,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section
        style={{
          position: 'relative',
          padding: '9rem 0 5rem 0',
          background: 'linear-gradient(135deg, var(--c-dark-blue) 0%, var(--c-blue-accent) 100%)',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            <Link href="/" style={{ color: 'inherit' }}>Início</Link>
            <span>/</span>
            <Link href="/atendimento" style={{ color: 'inherit' }}>Atendimento</Link>
            <span>/</span>
            <span style={{ color: 'var(--c-neon-blue)' }}>{cidade.nome}</span>
          </nav>

          <div style={{ maxWidth: '820px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', borderRadius: '30px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '1.5rem' }}>
              <MapPin size={16} color="var(--c-neon-blue)" />
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--c-white)', letterSpacing: '0.5px' }}>
                {cidade.nome} - {cidade.uf} · {cidade.regiao}
              </span>
            </div>

            <h1 style={{ color: 'var(--c-white)', fontSize: '3rem', marginBottom: '1.25rem', lineHeight: 1.1 }}>
              {cidade.h1}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              {cidade.subtitulo}
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/orcamento" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                Solicitar orçamento <ArrowRight size={18} />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-white" style={{ padding: '1rem 2rem' }}>
                <WhatsAppIcon size={20} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo principal */}
      <section className="section-padding" style={{ background: 'var(--c-white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '4rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', alignItems: 'start' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ width: '30px', height: '2px', background: 'var(--c-blue-primary)' }}></span>
                <span style={{ color: 'var(--c-blue-primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.8rem' }}>
                  Atendimento local
                </span>
              </div>
              <h2 style={{ fontSize: '2.25rem', marginBottom: '1.5rem', color: 'var(--c-dark-blue)' }}>
                Segurança eletrônica com quem conhece {cidade.nome}
              </h2>
              <p style={{ color: 'var(--c-metallic)', fontSize: '1.125rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                {cidade.resumo}
              </p>
              {cidade.paragrafos.map((paragrafo) => (
                <p key={paragrafo.slice(0, 40)} style={{ color: 'var(--c-metallic)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  {paragrafo}
                </p>
              ))}
            </div>

            <div className="premium-card" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,86,210,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-blue-primary)' }}>
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--c-dark-blue)' }}>Por que a ARC</h3>
              </div>

              {cidade.destaques.map((destaque) => (
                <div key={destaque.titulo} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <CheckCircle2 size={20} color="var(--c-blue-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <p style={{ fontWeight: 700, color: 'var(--c-dark-blue)', marginBottom: '0.25rem' }}>{destaque.titulo}</p>
                    <p style={{ color: 'var(--c-metallic)', fontSize: '0.95rem', lineHeight: 1.6 }}>{destaque.texto}</p>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--c-border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--c-metallic)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  <MapPin size={16} color="var(--c-blue-primary)" />
                  <span>Base operacional: {cidade.base} - SP</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--c-metallic)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <Clock size={16} color="var(--c-blue-primary)" />
                  <span>Vistoria técnica agendada em dias úteis</span>
                </div>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <WhatsAppIcon size={18} /> {cidade.cta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="section-padding" style={{ background: 'var(--c-bg-light)', borderTop: '1px solid var(--c-border-light)', borderBottom: '1px solid var(--c-border-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3.5rem auto' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: 'var(--c-dark-blue)' }}>
              Serviços mais procurados em <span className="text-primary">{cidade.nome}</span>
            </h2>
            <p style={{ color: 'var(--c-metallic)', fontSize: '1.125rem' }}>
              Do projeto à manutenção, com um único fornecedor responsável pela infraestrutura.
            </p>
          </div>

          <div className="grid grid-cols-3">
            {cidade.servicos.map((href) => {
              const servico = servicosPorHref[href];
              if (!servico) return null;
              return (
                <Link key={servico.href} href={servico.href} className="premium-card" style={{ display: 'block' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--c-dark-blue)' }}>{servico.titulo}</h3>
                  <p style={{ color: 'var(--c-metallic)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>{servico.descricao}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--c-blue-primary)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Ver detalhes <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bairros */}
      <section className="section-padding" style={{ background: 'var(--c-white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--c-dark-blue)' }}>
                Bairros e regiões atendidas em {cidade.nome}
              </h2>
              <p style={{ color: 'var(--c-metallic)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Atendemos toda a cidade e o entorno. Se o seu bairro não estiver na lista, fale com a equipe — o deslocamento é avaliado
                junto com o projeto.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cidade.bairros.map((bairro) => (
                  <span
                    key={bairro}
                    style={{
                      padding: '0.4rem 0.9rem',
                      borderRadius: '30px',
                      border: '1px solid var(--c-border-light)',
                      background: 'var(--c-bg-light)',
                      color: 'var(--c-metallic-dark)',
                      fontSize: '0.85rem',
                    }}
                  >
                    {bairro}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ background: 'linear-gradient(135deg, var(--c-dark-blue) 0%, var(--c-blue-accent) 100%)', borderRadius: '20px', padding: '2.5rem', color: 'var(--c-white)' }}>
              <Navigation size={32} color="var(--c-neon-blue)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ color: 'var(--c-white)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>
                Precisa de atendimento em {cidade.nome}?
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Envie a localização e o tipo de imóvel. Retornamos com o escopo do projeto e a agenda de vistoria.
              </p>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-white" style={{ width: '100%', justifyContent: 'center' }}>
                <WhatsAppIcon size={18} /> Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: 'var(--c-bg-light)', borderTop: '1px solid var(--c-border-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: 'var(--c-dark-blue)' }}>
              Perguntas frequentes
            </h2>
            <p style={{ color: 'var(--c-metallic)', fontSize: '1.05rem' }}>
              Dúvidas comuns de quem está avaliando segurança eletrônica em {cidade.nome}.
            </p>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cidade.faq.map((item) => (
              <details
                key={item.pergunta}
                className="premium-card"
                style={{ padding: '1.5rem 1.75rem', cursor: 'pointer' }}
              >
                <summary style={{ fontWeight: 700, color: 'var(--c-dark-blue)', fontSize: '1.05rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  {item.pergunta}
                  <span style={{ color: 'var(--c-blue-primary)', fontSize: '1.5rem', lineHeight: 1 }}>+</span>
                </summary>
                <p style={{ color: 'var(--c-metallic)', fontSize: '0.95rem', lineHeight: 1.8, marginTop: '1rem', marginBottom: 0 }}>
                  {item.resposta}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Outras cidades */}
      <section className="section-padding" style={{ background: 'var(--c-white)' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--c-dark-blue)' }}>
            Também atendemos
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {outrasCidades.map((outra) => (
              <Link
                key={outra.slug}
                href={`/atendimento/${outra.slug}`}
                style={{
                  padding: '0.6rem 1.1rem',
                  borderRadius: '30px',
                  border: '1px solid var(--c-border-light)',
                  background: 'var(--c-bg-light)',
                  color: 'var(--c-metallic-dark)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                }}
              >
                {outra.nome}
              </Link>
            ))}
            <Link
              href="/atendimento"
              style={{
                padding: '0.6rem 1.1rem',
                borderRadius: '30px',
                background: 'var(--c-blue-primary)',
                color: 'var(--c-white)',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              Ver todas as regiões
            </Link>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="section-padding" style={{ background: 'var(--c-bg-light)', borderTop: '1px solid var(--c-border-light)' }}>
        <div className="container">
          <div style={{ background: 'linear-gradient(135deg, var(--c-dark-blue) 0%, var(--c-blue-accent) 100%)', borderRadius: '24px', padding: '4rem 2rem', textAlign: 'center', color: 'var(--c-white)' }}>
            <h2 style={{ color: 'var(--c-white)', fontSize: '2.25rem', marginBottom: '1rem' }}>
              Projeto de segurança para {cidade.nome}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto 2rem auto' }}>
              Vistoria técnica, escopo detalhado e proposta sem compromisso. Fale com a equipe da ARC.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/orcamento" className="btn btn-white" style={{ padding: '0.875rem 2rem' }}>
                Solicitar orçamento <ArrowRight size={18} />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.875rem 2rem' }}>
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
