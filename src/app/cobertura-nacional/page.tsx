import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Clock, MapPin, Navigation, ShieldCheck, Truck } from 'lucide-react';
import { cidadesAtendimento } from '@/data/atendimento';
import { site, whatsappLink, quoteMessage } from '@/data/site';

export const metadata: Metadata = {
  title: 'Regiões Atendidas',
  description:
    'Bases em Guarulhos e São José dos Campos para atendimento elétrico na Grande São Paulo, Alto Tietê e Vale do Paraíba. Instalação, manutenção e SPDA em baixa tensão.',
  alternates: { canonical: '/cobertura-nacional' },
};

export default function CoberturaPage() {
  const vale = cidadesAtendimento.filter((cidade) => cidade.base === 'São José dos Campos');
  const guarulhos = cidadesAtendimento.filter((cidade) => cidade.base === 'Guarulhos');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span className="current">Regiões</span>
          </nav>

          <span className="hero-badge">
            <MapPin size={15} /> Guarulhos · São José dos Campos
          </span>

          <h1>Duas bases, atendimento regional</h1>
          <p>
            Matriz em Guarulhos e filial em São José dos Campos para atender a Grande São Paulo, o Alto
            Tietê e o Vale do Paraíba com deslocamento mais curto e agenda organizada.
          </p>

          <div className="btn-row" style={{ marginTop: '2rem' }}>
            <Link href="/orcamento" className="btn btn-accent">
              Verificar atendimento <ArrowRight size={17} />
            </Link>
            <a
              href={whatsappLink(quoteMessage('Gostaria de confirmar o atendimento na minha cidade.'))}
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
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Como funciona</span>
              <h2 style={{ marginBottom: '1.2rem' }}>
                Onde você estiver, o processo é o mesmo
              </h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.8rem' }}>
                A base muda o tempo de deslocamento, não o padrão do serviço. Toda solicitação passa por
                triagem, vistoria quando necessário, proposta com escopo e execução com teste.
              </p>

              <ul className="feature-list" style={{ gap: '1.1rem' }}>
                <li>
                  <MapPin size={18} />
                  <span><strong>Duas bases próprias:</strong> matriz em Guarulhos e filial em São José dos Campos.</span>
                </li>
                <li>
                  <Truck size={18} />
                  <span><strong>Deslocamento regional:</strong> atendimento na Grande São Paulo, Alto Tietê e Vale do Paraíba.</span>
                </li>
                <li>
                  <Clock size={18} />
                  <span><strong>Agenda confirmada:</strong> data e janela de atendimento informadas antes da visita.</span>
                </li>
                <li>
                  <ShieldCheck size={18} />
                  <span><strong>Baixa tensão:</strong> atuação exclusiva até 1 kV, conforme NBR 5410 e NR-10.</span>
                </li>
              </ul>
            </div>

            <div className="card" style={{ padding: '2.4rem' }}>
              <span className="icon-box icon-box--ink">
                <Navigation size={26} />
              </span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>Sua cidade não está na lista?</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Envie a localização e o tipo de serviço. Verificamos a viabilidade e informamos o
                deslocamento antes de qualquer compromisso.
              </p>

              <div className="chip-row" style={{ marginBottom: '1.5rem' }}>
                {cidadesAtendimento.slice(0, 6).map((cidade) => (
                  <span className="chip" key={cidade.slug}>{cidade.nome}</span>
                ))}
              </div>

              <a
                href={whatsappLink('Olá! Gostaria de saber se vocês atendem na minha cidade.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-block"
              >
                Consultar minha região
              </a>
              <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--muted-light)' }}>
                {site.phone.display} · {site.hours}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Cidades</span>
            <h2>Onde a ARC atende</h2>
            <p>
              Clique na cidade para ver bairros, serviços mais procurados e perguntas frequentes.
            </p>
          </div>

          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.3rem' }}>Vale do Paraíba</h3>
              <p style={{ color: 'var(--brand)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.2rem' }}>
                Filial São José dos Campos
              </p>
              <div className="grid grid-2" style={{ gap: '0.75rem' }}>
                {vale.map((cidade) => (
                  <Link key={cidade.slug} href={`/atendimento/${cidade.slug}`} className="card" style={{ padding: '1.2rem 1.3rem', flexDirection: 'row', alignItems: 'center', gap: '0.7rem' }}>
                    <MapPin size={16} color="var(--brand)" />
                    <span style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.92rem' }}>{cidade.nome}</span>
                    <ArrowRight size={14} style={{ marginLeft: 'auto', color: 'var(--brand)' }} />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.3rem' }}>Grande São Paulo e Alto Tietê</h3>
              <p style={{ color: 'var(--brand)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.2rem' }}>
                Matriz Guarulhos
              </p>
              <div className="grid grid-2" style={{ gap: '0.75rem' }}>
                {guarulhos.map((cidade) => (
                  <Link key={cidade.slug} href={`/atendimento/${cidade.slug}`} className="card" style={{ padding: '1.2rem 1.3rem', flexDirection: 'row', alignItems: 'center', gap: '0.7rem' }}>
                    <MapPin size={16} color="var(--brand)" />
                    <span style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.92rem' }}>{cidade.nome}</span>
                    <ArrowRight size={14} style={{ marginLeft: 'auto', color: 'var(--brand)' }} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="callout" style={{ marginTop: '2.5rem' }}>
            <Check size={18} />
            <span>
              O deslocamento é confirmado junto com o escopo. Atendimentos fora da região podem ser
              avaliados conforme a demanda e a agenda.
            </span>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="cta-panel">
            <h2>Atendimento elétrico com agenda previsível</h2>
            <p>
              Solicite uma vistoria técnica em Guarulhos, São José dos Campos ou nas cidades do entorno.
            </p>
            <div className="btn-row">
              <Link href="/orcamento" className="btn btn-accent">
                Solicitar orçamento <ArrowRight size={17} />
              </Link>
              <Link href="/atendimento" className="btn btn-ghost-light">
                Ver cidades
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
