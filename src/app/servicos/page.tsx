import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import ServiceIcon from '@/components/ServiceIcon';
import { serviceList } from '@/data/seo-pages';
import { whatsappLink, quoteMessage } from '@/data/site';

export const metadata: Metadata = {
  title: 'Serviços Elétricos em Baixa Tensão',
  description:
    'Instalação elétrica, manutenção preventiva e corretiva, SPDA, aterramento, quadros, iluminação, laudos e emergência. Serviços em baixa tensão para empresas e residências.',
  alternates: { canonical: '/servicos' },
};

export default function ServicosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span className="current">Serviços</span>
          </nav>

          <span className="hero-badge">
            <ShieldCheck size={15} /> Somente baixa tensão · até 1 kV
          </span>

          <h1>Serviços elétricos com projeto, teste e documentação</h1>
          <p>
            Instalação, manutenção, SPDA e adequações em baixa tensão. Escolha o serviço para ver o
            escopo, o que está incluído e as dúvidas mais comuns.
          </p>

          <div className="btn-row" style={{ marginTop: '2rem' }}>
            <Link href="/orcamento" className="btn btn-accent">
              Solicitar orçamento <ArrowRight size={17} />
            </Link>
            <a
              href={whatsappLink(quoteMessage())}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost-light"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="grid grid-3">
            {serviceList.map((service) => (
              <article className="card" key={service.slug}>
                <span className="icon-box">
                  <ServiceIcon name={service.icon} size={28} />
                </span>
                <h3>{service.h1.split('—')[0].trim()}</h3>
                <p style={{ marginBottom: '1.2rem' }}>{service.summary}</p>

                <ul className="feature-list" style={{ gap: '0.55rem', marginBottom: '0.5rem' }}>
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature} style={{ fontSize: '0.875rem' }}>
                      <Check size={15} /> {feature}
                    </li>
                  ))}
                </ul>

                <Link href={`/servicos/${service.slug}`} className="card-link">
                  Ver escopo completo <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          <div className="callout" style={{ marginTop: '2.5rem' }}>
            <ShieldCheck size={18} />
            <span>
              <strong>Atuação exclusiva em baixa tensão (até 1 kV).</strong> Não executamos serviços em
              média ou alta tensão. Para essas demandas, orientamos o encaminhamento correto.
            </span>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Não sabe qual serviço precisa?</h2>
            <p>
              Descreva o problema ou envie uma foto do quadro. A equipe indica o serviço adequado e o
              próximo passo.
            </p>
            <div className="btn-row">
              <Link href="/orcamento" className="btn btn-accent">
                Falar com a equipe <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
