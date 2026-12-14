import React from 'react';
import Link from 'next/link';
import { ArrowRight, Home, MapPin, PhoneCall, Search, ShieldCheck, Wrench } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { serviceList } from '@/data/seo-pages';
import { site, whatsappLink } from '@/data/site';

const atalhos = [
  {
    href: '/servicos',
    title: 'Serviços',
    desc: 'Instalação, manutenção, SPDA, aterramento, laudos e mais.',
    icon: <Wrench size={24} />,
  },
  {
    href: '/sobre-a-empresa',
    title: 'Quem somos',
    desc: 'Conheça a estrutura, a experiência técnica e a história da ARC.',
    icon: <ShieldCheck size={24} />,
  },
  {
    href: '/atendimento',
    title: 'Regiões',
    desc: 'Guarulhos, São José dos Campos e cidades do entorno.',
    icon: <MapPin size={24} />,
  },
  {
    href: '/contato',
    title: 'Contato',
    desc: 'Fale com a equipe técnica e comercial de forma direta.',
    icon: <PhoneCall size={24} />,
  },
];

export default function NotFound() {
  return (
    <>
      <section className="page-hero" style={{ padding: '9rem 0 5rem', textAlign: 'center' }}>
        <div className="container">
          <span className="hero-badge">
            <Search size={15} /> Erro 404
          </span>

          <div
            aria-hidden="true"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(5rem, 18vw, 10rem)',
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: '-0.05em',
              background: 'linear-gradient(135deg, #ffffff 0%, #ffb020 60%, #0f5be0 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              marginBottom: '0.5rem',
            }}
          >
            404
          </div>

          <h1 style={{ color: '#ffffff', marginBottom: '1.2rem' }}>
            Página não encontrada
          </h1>

          <p style={{ margin: '0 auto 2.5rem', maxWidth: '620px' }}>
            O endereço que você tentou acessar não existe, foi movido ou está temporariamente
            indisponível. Use um dos atalhos abaixo para continuar navegando.
          </p>

          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn btn-accent">
              <Home size={17} /> Voltar ao início
            </Link>
            <a
              href={whatsappLink('Olá! Preciso de ajuda pelo site da ARC.')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost-light"
            >
              <WhatsAppIcon size={18} color="#ffffff" /> Falar com a equipe
            </a>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Navegação rápida</span>
            <h2>Talvez você estivesse procurando</h2>
          </div>

          <div className="grid grid-4">
            {atalhos.map((item) => (
              <Link key={item.href} href={item.href} className="card">
                <span className="icon-box">{item.icon}</span>
                <h3 style={{ fontSize: '1.1rem' }}>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="card-link">
                  Acessar <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Serviços mais procurados:
            </p>
            <div className="chip-row" style={{ justifyContent: 'center' }}>
              {serviceList.slice(0, 5).map((service) => (
                <Link key={service.slug} href={`/servicos/${service.slug}`} className="chip">
                  {service.h1.split('—')[0].trim()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Ainda precisa de ajuda?</h2>
            <p>Fale com a equipe pelo WhatsApp ou solicite um orçamento.</p>
            <div className="btn-row">
              <Link href="/orcamento" className="btn btn-accent">
                Solicitar orçamento <ArrowRight size={17} />
              </Link>
              <a href={site.phone.tel} className="btn btn-ghost-light">
                <PhoneCall size={17} /> {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
