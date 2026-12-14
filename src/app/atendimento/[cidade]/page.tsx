import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, ArrowRight, Check, ShieldCheck, Clock, Navigation } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { cidadesAtendimento, cidadesPorSlug, servicosPorHref } from '@/data/atendimento';
import { site, whatsappLink } from '@/data/site';

const BASE_URL = site.url;

type Props = { params: Promise<{ cidade: string }> };

export function generateStaticParams() {
  return cidadesAtendimento.map((cidade) => ({ cidade: cidade.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cidade: slug } = await params;
  const cidade = cidadesPorSlug[slug];

  if (!cidade) return { title: 'Cidade não encontrada' };

  return {
    title: cidade.title,
    description: cidade.description,
    alternates: { canonical: `/atendimento/${cidade.slug}` },
    openGraph: {
      title: cidade.title,
      description: cidade.description,
      url: `${BASE_URL}/atendimento/${cidade.slug}`,
      siteName: site.name,
      locale: 'pt_BR',
      type: 'website',
    },
  };
}

export default async function CidadeAtendimentoPage({ params }: Props) {
  const { cidade: slug } = await params;
  const cidade = cidadesPorSlug[slug];

  if (!cidade) notFound();

  const whatsappHref = whatsappLink(
    `Olá! Preciso de um serviço elétrico em ${cidade.nome}. Podem me ajudar?`
  );

  const outrasCidades = cidadesAtendimento.filter((item) => item.slug !== cidade.slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    name: `${site.name} — Atendimento em ${cidade.nome}`,
    description: cidade.description,
    url: `${BASE_URL}/atendimento/${cidade.slug}`,
    telephone: site.phone.tel,
    priceRange: '$$',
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

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <Link href="/atendimento">Atendimento</Link>
            <span>/</span>
            <span className="current">{cidade.nome}</span>
          </nav>

          <span className="hero-badge">
            <MapPin size={15} /> {cidade.nome} - {cidade.uf} · {cidade.regiao}
          </span>

          <h1>{cidade.h1}</h1>
          <p>{cidade.subtitulo}</p>

          <div className="btn-row" style={{ marginTop: '2rem' }}>
            <Link href="/orcamento" className="btn btn-accent">
              Solicitar orçamento <ArrowRight size={17} />
            </Link>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-ghost-light">
              <WhatsAppIcon size={18} color="#ffffff" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Atendimento local</span>
              <h2 style={{ marginBottom: '1.4rem' }}>
                Serviço elétrico com quem conhece {cidade.nome}
              </h2>
              <div className="prose">
                <p>{cidade.resumo}</p>
                {cidade.paragrafos.map((paragrafo) => (
                  <p key={paragrafo.slice(0, 40)}>{paragrafo}</p>
                ))}
              </div>

              <div className="callout" style={{ marginTop: '1.8rem' }}>
                <ShieldCheck size={18} />
                <span>Atendimento exclusivo em baixa tensão (até 1 kV).</span>
              </div>
            </div>

            <aside className="card" style={{ padding: '2.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <span className="icon-box" style={{ margin: 0, width: '48px', height: '48px', borderRadius: '12px' }}>
                  <ShieldCheck size={24} />
                </span>
                <h3 style={{ fontSize: '1.25rem' }}>Por que a ARC</h3>
              </div>

              {cidade.destaques.map((destaque) => (
                <div key={destaque.titulo} style={{ display: 'flex', gap: '0.7rem', marginBottom: '1.2rem' }}>
                  <Check size={19} color="var(--brand)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <p style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '0.2rem' }}>{destaque.titulo}</p>
                    <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{destaque.texto}</p>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '1.4rem', paddingTop: '1.4rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.88rem', marginBottom: '0.6rem' }}>
                  <MapPin size={15} color="var(--brand)" />
                  <span>Base operacional: {cidade.base} - SP</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.88rem', marginBottom: '1.4rem' }}>
                  <Clock size={15} color="var(--brand)" />
                  <span>Vistoria técnica agendada em dias úteis</span>
                </div>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-primary btn-block">
                  <WhatsAppIcon size={18} color="#ffffff" /> {cidade.cta}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <h2 style={{ fontSize: '2.1rem', marginBottom: '0.8rem' }}>
              Serviços mais procurados em <span className="text-brand">{cidade.nome}</span>
            </h2>
            <p>Do projeto à manutenção, com um único responsável pela infraestrutura elétrica.</p>
          </div>

          <div className="grid grid-3">
            {cidade.servicos.map((href) => {
              const servico = servicosPorHref[href];
              if (!servico) return null;
              return (
                <Link key={servico.href} href={servico.href} className="card">
                  <h3 style={{ fontSize: '1.2rem' }}>{servico.titulo}</h3>
                  <p style={{ marginBottom: '1rem' }}>{servico.descricao}</p>
                  <span className="card-link" style={{ marginTop: 'auto' }}>
                    Ver detalhes <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <h2 style={{ fontSize: '1.9rem', marginBottom: '1rem' }}>
                Bairros e regiões atendidas em {cidade.nome}
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Atendemos a cidade e o entorno. Se o seu bairro não estiver na lista, fale com a equipe —
                o deslocamento é avaliado junto com o projeto.
              </p>
              <div className="chip-row">
                {cidade.bairros.map((bairro) => (
                  <span className="chip" key={bairro}>{bairro}</span>
                ))}
              </div>
            </div>

            <div className="card" style={{ background: 'linear-gradient(135deg, var(--ink) 0%, #10294a 100%)', border: 'none', padding: '2.5rem' }}>
              <Navigation size={30} color="var(--accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ color: '#ffffff', fontSize: '1.5rem', marginBottom: '0.7rem' }}>
                Precisa de atendimento em {cidade.nome}?
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Envie a localização, o tipo de imóvel e o que precisa ser feito. Retornamos com o escopo
                e a agenda de vistoria.
              </p>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-accent btn-block">
                <WhatsAppIcon size={18} color="#081426" /> Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <h2>Perguntas frequentes</h2>
            <p>Dúvidas comuns de quem está avaliando serviço elétrico em {cidade.nome}.</p>
          </div>

          <div className="faq">
            {cidade.faq.map((item) => (
              <details key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <h2 style={{ fontSize: '1.7rem', marginBottom: '1.5rem' }}>Também atendemos</h2>
          <div className="chip-row">
            {outrasCidades.map((outra) => (
              <Link key={outra.slug} href={`/atendimento/${outra.slug}`} className="chip">
                {outra.nome}
              </Link>
            ))}
            <Link href="/atendimento" className="chip" style={{ background: 'var(--brand)', color: '#ffffff', borderColor: 'var(--brand)' }}>
              Ver todas as regiões
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Projeto elétrico para {cidade.nome}</h2>
            <p>
              Vistoria técnica, escopo detalhado e proposta sem compromisso. Fale com a equipe da ARC.
            </p>
            <div className="btn-row">
              <Link href="/orcamento" className="btn btn-accent">
                Solicitar orçamento <ArrowRight size={17} />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-ghost-light">
                <WhatsAppIcon size={18} color="#ffffff" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
