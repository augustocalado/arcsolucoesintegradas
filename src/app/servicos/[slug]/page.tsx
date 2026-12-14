import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ServiceIcon from '@/components/ServiceIcon';
import { getService, seoPages, serviceList } from '@/data/seo-pages';
import { areaServed, site, whatsappLink } from '@/data/site';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(seoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getService(slug);

  if (!page) return { title: 'Serviço não encontrado' };

  return {
    title: page.title,
    description: page.desc,
    keywords: page.keywords,
    alternates: { canonical: `/servicos/${slug}` },
    openGraph: {
      title: page.title,
      description: page.desc,
      url: `${site.url}/servicos/${slug}`,
      siteName: site.name,
      locale: 'pt_BR',
      type: 'website',
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = getService(slug);

  if (!page) notFound();

  const relacionados = serviceList.filter((service) => service.slug !== slug).slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': page.schema,
    '@id': `${site.url}/servicos/${slug}#service`,
    name: page.h1,
    serviceType: page.h1,
    description: page.desc,
    url: `${site.url}/servicos/${slug}`,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: areaServed.map((name) => ({ '@type': 'City', name })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: item.resposta },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${site.url}/servicos` },
      { '@type': 'ListItem', position: 3, name: page.h1, item: `${site.url}/servicos/${slug}` },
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
            <Link href="/servicos">Serviços</Link>
            <span>/</span>
            <span className="current">{page.h1}</span>
          </nav>

          <span className="hero-badge">
            <ShieldCheck size={15} /> Serviço em baixa tensão
          </span>

          <h1>{page.h1}</h1>
          <p>{page.subtitle}</p>

          <div className="btn-row" style={{ marginTop: '2rem' }}>
            <Link href="/orcamento" className="btn btn-accent">
              Solicitar orçamento <ArrowRight size={17} />
            </Link>
            <a
              href={whatsappLink(`Olá! Gostaria de um orçamento de ${page.h1.toLowerCase()}.`)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost-light"
            >
              <WhatsAppIcon size={18} color="#ffffff" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Como funciona</span>
              <h2 style={{ marginBottom: '1.4rem' }}>{page.aboutTitle}</h2>
              <div className="prose">
                <p>{page.aboutText}</p>
              </div>

              <h3 style={{ margin: '2.2rem 0 1rem', fontSize: '1.2rem' }}>O que está incluído</h3>
              <ul className="feature-list">
                {page.features.map((feature) => (
                  <li key={feature}>
                    <Check size={17} /> {feature}
                  </li>
                ))}
              </ul>

              <div className="callout" style={{ marginTop: '2rem' }}>
                <ShieldCheck size={18} />
                <span>
                  Atendimento exclusivo em baixa tensão (até 1 kV), conforme NBR 5410 e NR-10.
                </span>
              </div>
            </div>

            <aside className="card" style={{ padding: '2.2rem', position: 'sticky', top: '6.5rem' }}>
              <span className="icon-box icon-box--lg">
                <ServiceIcon name={page.icon} size={30} />
              </span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>
                Precisa deste serviço?
              </h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Envie o endereço, o tipo de imóvel e uma foto do quadro se possível. Retornamos com o
                escopo e o prazo.
              </p>

              <div className="feature-list" style={{ gap: '0.65rem', marginBottom: '1.6rem' }}>
                <li style={{ fontSize: '0.875rem' }}><Check size={15} /> Diagnóstico antes do orçamento</li>
                <li style={{ fontSize: '0.875rem' }}><Check size={15} /> Escopo e prazo por escrito</li>
                <li style={{ fontSize: '0.875rem' }}><Check size={15} /> Registro dos testes e do serviço</li>
              </div>

              <a
                href={whatsappLink(`Olá! Preciso de ${page.h1.toLowerCase()}. Podem me ajudar?`)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-block"
              >
                <WhatsAppIcon size={18} color="#ffffff" /> Falar no WhatsApp
              </a>

              <Link
                href="/orcamento"
                className="btn btn-outline btn-block"
                style={{ marginTop: '0.7rem' }}
              >
                Preencher formulário
              </Link>

              <p style={{ marginTop: '1.2rem', fontSize: '0.78rem', color: 'var(--muted-light)', textAlign: 'center' }}>
                {site.phone.display} · {site.hours}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Dúvidas sobre o serviço</span>
            <h2>Perguntas frequentes</h2>
          </div>

          <div className="faq">
            {page.faq.map((item) => (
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
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Outros serviços</span>
            <h2>Talvez você também precise</h2>
          </div>

          <div className="grid grid-3">
            {relacionados.map((service) => (
              <article className="card" key={service.slug}>
                <span className="icon-box">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3 style={{ fontSize: '1.1rem' }}>{service.h1.split('—')[0].trim()}</h3>
                <p>{service.summary}</p>
                <Link href={`/servicos/${service.slug}`} className="card-link">
                  Ver detalhes <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Vamos avaliar sua instalação?</h2>
            <p>
              Solicite uma vistoria técnica ou envie sua dúvida. Atendemos Guarulhos, São José dos
              Campos e região.
            </p>
            <div className="btn-row">
              <Link href="/orcamento" className="btn btn-accent">
                Solicitar orçamento <ArrowRight size={17} />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost-light"
              >
                <WhatsAppIcon size={18} color="#ffffff" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
