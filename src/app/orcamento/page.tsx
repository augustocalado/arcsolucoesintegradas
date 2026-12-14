import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import QuoteForm from '@/components/QuoteForm';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { site, whatsappLink } from '@/data/site';

export const metadata: Metadata = {
  title: 'Solicitar Orçamento de Serviço Elétrico',
  description:
    'Solicite orçamento de instalação elétrica, manutenção, SPDA, aterramento ou laudo. Atendimento em baixa tensão para empresas, condomínios e residências.',
  alternates: { canonical: '/orcamento' },
};

export default function OrcamentoPage() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: '3.5rem' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span className="current">Orçamento</span>
          </nav>

          <span className="hero-badge">
            <ShieldCheck size={15} /> Orçamento em baixa tensão
          </span>

          <h1>Solicitar orçamento</h1>
          <p>
            Conte o que você precisa. A solicitação vai direto para o WhatsApp da equipe e retornamos em
            até 24 horas úteis.
          </p>
        </div>
      </section>

      <section className="section section--white" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start', gap: '3rem' }}>
            <QuoteForm />

            <aside>
              <span className="eyebrow">Contato direto</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                Prefere falar agora?
              </h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Para urgências, envie uma mensagem com foto do quadro e a descrição do problema. Para
                projetos, o formulário ajuda a organizar as informações.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
                <div className="contact-item">
                  <span className="icon-box">
                    <Phone size={20} />
                  </span>
                  <div>
                    <h4>Telefone / WhatsApp</h4>
                    <a href={whatsappLink()} target="_blank" rel="noreferrer">
                      {site.phone.display}
                    </a>
                    <small>Atendimento em dias úteis</small>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="icon-box">
                    <Mail size={20} />
                  </span>
                  <div>
                    <h4>E-mail</h4>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                    <small>Retorno em até 24h úteis</small>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="icon-box">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <h4>Bases operacionais</h4>
                    <p>
                      {site.address.street} — {site.address.city}, {site.address.state}
                      <br />
                      Filial: {site.branch.city}, {site.branch.state}
                    </p>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="icon-box">
                    <Clock size={20} />
                  </span>
                  <div>
                    <h4>Horário</h4>
                    <p>{site.hours}</p>
                    <small>{site.emergency}</small>
                  </div>
                </div>
              </div>

              <div className="callout" style={{ marginTop: '2rem' }}>
                <ShieldCheck size={18} />
                <span>
                  <strong>Somente baixa tensão (até 1 kV).</strong> Não executamos serviços em média ou
                  alta tensão.
                </span>
              </div>

              <a
                href={whatsappLink('Olá! Preciso de um orçamento de serviço elétrico.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-block"
                style={{ marginTop: '1.5rem' }}
              >
                <WhatsAppIcon size={18} color="#ffffff" /> Chamar no WhatsApp
              </a>

              <Link href="/servicos" className="btn btn-outline btn-block" style={{ marginTop: '0.7rem' }}>
                Ver serviços <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
