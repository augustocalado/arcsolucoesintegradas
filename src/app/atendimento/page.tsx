import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { cidadesAtendimento } from '@/data/atendimento';

const BASE_URL = 'https://arcsolucoesintegradas.com.br';

export const metadata: Metadata = {
  title: 'Onde Atendemos | Segurança Eletrônica em SP e Vale do Paraíba | ARC',
  description:
    'Atendimento de segurança eletrônica, CFTV, controle de acesso e automação em São José dos Campos, Guarulhos, Jacareí, Taubaté, Guararema, Santa Isabel, Aparecida e região.',
  alternates: { canonical: '/atendimento' },
};

const whatsappHref = `https://wa.me/5511973098174?text=${encodeURIComponent(
  'Olá! Preciso de um orçamento de segurança eletrônica na minha região.'
)}`;

const regioes = [
  {
    nome: 'Vale do Paraíba',
    base: 'Filial São José dos Campos',
    texto:
      'Atendimento a partir da filial de São José dos Campos, cobrindo o polo industrial e tecnológico do Vale, clínicas, comércio e residências.',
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

      <section
        style={{
          padding: '9rem 0 5rem 0',
          background: 'linear-gradient(135deg, var(--c-dark-blue) 0%, var(--c-blue-accent) 100%)',
        }}
      >
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            <Link href="/" style={{ color: 'inherit' }}>Início</Link>
            <span>/</span>
            <span style={{ color: 'var(--c-neon-blue)' }}>Atendimento</span>
          </nav>

          <div style={{ maxWidth: '820px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', borderRadius: '30px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '1.5rem' }}>
              <MapPin size={16} color="var(--c-neon-blue)" />
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--c-white)' }}>
                São Paulo · Vale do Paraíba · Alto Tietê
              </span>
            </div>

            <h1 style={{ color: 'var(--c-white)', fontSize: '3rem', marginBottom: '1.25rem', lineHeight: 1.1 }}>
              Onde a ARC <span style={{ color: 'var(--c-neon-blue)' }}>atende</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              Duas bases operacionais — Guarulhos e São José dos Campos — para atender empresas, comércios, clínicas e residências em
              toda a região. Escolha a cidade e veja como funciona o atendimento local.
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

      <section className="section-padding" style={{ background: 'var(--c-white)' }}>
        <div className="container">
          <div className="grid grid-cols-3">
            {[
              { icon: <ShieldCheck size={28} />, titulo: 'Duas bases próprias', texto: 'Matriz em Guarulhos e filial em São José dos Campos, com equipe técnica local.' },
              { icon: <Truck size={28} />, titulo: 'Logística de reposição', texto: 'Peças e equipamentos de reposição para reduzir o tempo de manutenção.' },
              { icon: <Clock size={28} />, titulo: 'SLA definido', texto: 'Prazos de atendimento acordados em contrato, com registro de cada chamado.' },
            ].map((item) => (
              <div key={item.titulo} className="premium-card">
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'rgba(0,86,210,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-blue-primary)', marginBottom: '1.25rem' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--c-dark-blue)' }}>{item.titulo}</h3>
                <p style={{ color: 'var(--c-metallic)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: 'var(--c-bg-light)', borderTop: '1px solid var(--c-border-light)' }}>
        <div className="container">
          {regioes.map((regiao) => (
            <div key={regiao.nome} style={{ marginBottom: '3.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--c-dark-blue)' }}>{regiao.nome}</h2>
                <span style={{ color: 'var(--c-blue-primary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {regiao.base}
                </span>
              </div>
              <p style={{ color: 'var(--c-metallic)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem', maxWidth: '820px' }}>
                {regiao.texto}
              </p>

              <div className="grid grid-cols-3">
                {cidadesOrdenadas
                  .filter((cidade) => (regiao.nome === 'Vale do Paraíba' ? cidade.base === 'São José dos Campos' : cidade.base === 'Guarulhos'))
                  .map((cidade) => (
                    <Link key={cidade.slug} href={`/atendimento/${cidade.slug}`} className="premium-card" style={{ display: 'block' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--c-blue-primary)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                        <MapPin size={14} /> {cidade.uf} · {cidade.regiao}
                      </div>
                      <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: 'var(--c-dark-blue)' }}>{cidade.nome}</h3>
                      <p style={{ color: 'var(--c-metallic)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>{cidade.resumo}</p>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--c-blue-primary)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Ver atendimento <ArrowRight size={14} />
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding" style={{ background: 'var(--c-white)' }}>
        <div className="container">
          <div style={{ background: 'linear-gradient(135deg, var(--c-dark-blue) 0%, var(--c-blue-accent) 100%)', borderRadius: '24px', padding: '4rem 2rem', textAlign: 'center', color: 'var(--c-white)' }}>
            <h2 style={{ color: 'var(--c-white)', fontSize: '2.25rem', marginBottom: '1rem' }}>
              Sua cidade não está na lista?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto 2rem auto' }}>
              Atendemos toda a região com equipe própria e parceiros homologados. Envie sua localização e verificamos a viabilidade.
            </p>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-white" style={{ padding: '0.875rem 2rem' }}>
              <WhatsAppIcon size={18} /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
