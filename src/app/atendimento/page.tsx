import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, ArrowRight, ShieldCheck, Truck, Clock, Check } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { cidadesAtendimento } from '@/data/atendimento';
import { site, whatsappLink } from '@/data/site';

const BASE_URL = site.url;

export const metadata: Metadata = {
  title: 'Onde Atendemos | Eletricista em SP, Vale do Paraíba e Alto Tietê',
  description:
    'Atendimento elétrico em São José dos Campos, Guarulhos, Jacareí, Taubaté, Caçapava, Guaratinguetá, Guararema, Santa Isabel e Aparecida. Instalação, manutenção e SPDA em baixa tensão.',
  alternates: { canonical: '/atendimento' },
};

const whatsappHref = whatsappLink(
  'Olá! Preciso de um serviço elétrico na minha região. Podem me ajudar?'
);

const regioes = [
  {
    nome: 'Vale do Paraíba',
    base: 'Filial São José dos Campos',
    texto:
      'Atendimento a partir da filial de São José dos Campos para indústrias, clínicas, comércios, condomínios e residências do Vale.',
  },
  {
    nome: 'Grande São Paulo e Alto Tietê',
    base: 'Matriz Guarulhos',
    texto:
      'Matriz em Guarulhos, com atendimento a empresas, logística, varejo e condomínios da Grande São Paulo e do Alto Tietê.',
  },
];

export default function AtendimentoPage() {
  const cidadesOrdenadas = [...cidadesAtendimento].sort((a, b) => a.prioridade - b.prioridade);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Atendimento', item: `${BASE_URL}/atendimento` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span className="current">Atendimento</span>
          </nav>

          <span className="hero-badge">
            <MapPin size={15} /> São Paulo · Vale do Paraíba · Alto Tietê
          </span>

          <h1>Onde a ARC atende</h1>
          <p>
            Duas bases operacionais — Guarulhos e São José dos Campos — para atender empresas,
            comércios, condomínios e residências. Escolha a cidade e veja como funciona o atendimento
            local.
          </p>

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
          <div className="grid grid-3">
            {[
              {
                icon: <ShieldCheck size={26} />,
                titulo: 'Baixa tensão',
                texto: 'Atuação exclusiva até 1 kV, com foco em segurança e conformidade.',
              },
              {
                icon: <Truck size={26} />,
                titulo: 'Duas bases',
                texto: 'Matriz em Guarulhos e filial em São José dos Campos, com equipe regional.',
              },
              {
                icon: <Clock size={26} />,
                titulo: 'Agenda definida',
                texto: 'Vistoria, escopo e prazo confirmados antes da execução.',
              },
            ].map((item) => (
              <div className="card" key={item.titulo}>
                <span className="icon-box">{item.icon}</span>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          {regioes.map((regiao) => (
            <div key={regiao.nome} style={{ marginBottom: '3.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                <h2 style={{ fontSize: '1.8rem' }}>{regiao.nome}</h2>
                <span style={{ color: 'var(--brand)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {regiao.base}
                </span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem', maxWidth: '820px' }}>
                {regiao.texto}
              </p>

              <div className="grid grid-3">
                {cidadesOrdenadas
                  .filter((cidade) => (regiao.nome === 'Vale do Paraíba' ? cidade.base === 'São José dos Campos' : cidade.base === 'Guarulhos'))
                  .map((cidade) => (
                    <Link key={cidade.slug} href={`/atendimento/${cidade.slug}`} className="card">
                      <div className="eyebrow" style={{ marginBottom: '0.7rem' }}>
                        <MapPin size={14} /> {cidade.uf} · {cidade.regiao}
                      </div>
                      <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{cidade.nome}</h3>
                      <p style={{ marginBottom: '1rem' }}>{cidade.resumo}</p>
                      <span className="card-link" style={{ marginTop: 'auto' }}>
                        Ver atendimento <ArrowRight size={14} />
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Antes de solicitar</span>
              <h2>O que ajuda a agilizar o orçamento</h2>
              <p style={{ color: 'var(--muted)', marginTop: '1rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                Quanto mais informação, mais preciso o escopo. Se possível, envie fotos do quadro, do
                local e a lista de equipamentos que serão ligados.
              </p>
              <ul className="feature-list">
                <li><Check size={17} /> Endereço completo e tipo de imóvel</li>
                <li><Check size={17} /> Descrição do problema ou do serviço desejado</li>
                <li><Check size={17} /> Fotos do quadro elétrico e do local</li>
                <li><Check size={17} /> Se o imóvel está em obra ou em funcionamento</li>
              </ul>
            </div>

            <div className="card" style={{ padding: '2.2rem' }}>
              <h3 style={{ marginBottom: '0.8rem' }}>Sua cidade não está na lista?</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Atendemos a região com deslocamento avaliado caso a caso. Envie sua localização e
                verificamos a viabilidade.
              </p>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-primary btn-block">
                <WhatsAppIcon size={18} color="#ffffff" /> Falar no WhatsApp
              </a>
              <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--muted-light)' }}>
                {site.phone.display} · {site.hours}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Precisa de atendimento na sua cidade?</h2>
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
