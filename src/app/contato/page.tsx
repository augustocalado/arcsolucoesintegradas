import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { site, whatsappLink, quoteMessage } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale com a ARC Soluções Elétricas por WhatsApp, telefone ou e-mail. Atendimento em Guarulhos, São José dos Campos e região, exclusivamente em baixa tensão.',
  alternates: { canonical: '/contato' },
};

const assuntos = [
  'Instalação elétrica',
  'Manutenção preventiva',
  'Corretiva / emergência',
  'SPDA e para-raios',
  'Laudo ou inspeção',
  'Outro assunto',
];

export default function ContatoPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span className="current">Contato</span>
          </nav>

          <span className="hero-badge">
            <Phone size={15} /> Fale com a ARC
          </span>

          <h1>Contato</h1>
          <p>
            Envie sua dúvida, peça uma vistoria ou solicite orçamento. Atendemos Guarulhos, São José dos
            Campos e região, exclusivamente em baixa tensão.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Canais de atendimento</span>
              <h2 style={{ marginBottom: '1rem' }}>Como prefere falar?</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
                O WhatsApp é o caminho mais rápido para enviar fotos do quadro e receber orientação. Para
                propostas e documentos, o e-mail funciona melhor.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <a
                  href={whatsappLink(quoteMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="card"
                  style={{ padding: '1.4rem', flexDirection: 'row', alignItems: 'center', gap: '1rem' }}
                >
                  <span className="icon-box" style={{ margin: 0, background: '#e7fbee', color: '#128c4a' }}>
                    <WhatsAppIcon size={24} color="#128c4a" />
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.15rem' }}>WhatsApp</h3>
                    <p style={{ fontSize: '0.9rem' }}>{site.phone.display}</p>
                  </div>
                  <ArrowRight size={18} style={{ marginLeft: 'auto', color: 'var(--brand)' }} />
                </a>

                <a href={site.phone.tel} className="card" style={{ padding: '1.4rem', flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
                  <span className="icon-box" style={{ margin: 0 }}>
                    <Phone size={22} />
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.15rem' }}>Telefone</h3>
                    <p style={{ fontSize: '0.9rem' }}>{site.phone.display}</p>
                  </div>
                  <ArrowRight size={18} style={{ marginLeft: 'auto', color: 'var(--brand)' }} />
                </a>

                <a href={`mailto:${site.email}`} className="card" style={{ padding: '1.4rem', flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
                  <span className="icon-box" style={{ margin: 0 }}>
                    <Mail size={22} />
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.15rem' }}>E-mail</h3>
                    <p style={{ fontSize: '0.9rem' }}>{site.email}</p>
                  </div>
                  <ArrowRight size={18} style={{ marginLeft: 'auto', color: 'var(--brand)' }} />
                </a>
              </div>

              <div className="callout" style={{ marginTop: '2rem' }}>
                <ShieldCheck size={18} />
                <span>
                  <strong>Atuação exclusiva em baixa tensão (até 1 kV).</strong> Não executamos serviços
                  em média ou alta tensão.
                </span>
              </div>
            </div>

            <aside className="card" style={{ padding: '2.2rem' }}>
              <span className="eyebrow">Antes de enviar</span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>O que informar</h3>
              <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                Essas informações ajudam a equipe a entender o caso e responder com mais precisão.
              </p>

              <div className="feature-list" style={{ gap: '0.9rem' }}>
                {assuntos.map((assunto) => (
                  <li key={assunto} style={{ fontSize: '0.9rem' }}>
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: 'var(--accent)',
                        flexShrink: 0,
                        marginTop: '8px',
                      }}
                    />
                    {assunto}
                  </li>
                ))}
              </div>

              <div style={{ marginTop: '1.8rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.88rem', marginBottom: '0.6rem' }}>
                  <Clock size={15} color="var(--brand)" /> {site.hours}
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.88rem' }}>
                  <MapPin size={15} color="var(--brand)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    {site.address.street} — {site.address.city}, {site.address.state}
                    <br />
                    Filial: {site.branch.city}, {site.branch.state}
                  </span>
                </div>
              </div>

              <Link href="/orcamento" className="btn btn-primary btn-block" style={{ marginTop: '1.5rem' }}>
                Preencher formulário <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Uma dúvida técnica? Fale com a equipe.</h2>
            <p>
              Instalação, manutenção, SPDA, aterramento ou laudo: explicamos o próximo passo antes de
              qualquer contratação.
            </p>
            <div className="btn-row">
              <a
                href={whatsappLink(quoteMessage())}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
              >
                <WhatsAppIcon size={18} color="#081426" /> Chamar no WhatsApp
              </a>
              <Link href="/servicos" className="btn btn-ghost-light">
                Ver serviços <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
