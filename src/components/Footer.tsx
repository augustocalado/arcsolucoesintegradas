import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { serviceList } from '@/data/seo-pages';
import { areaServed, site, whatsappLink } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light size={50} />
            <p>
              Instalações elétricas, manutenção e SPDA em baixa tensão para empresas, condomínios e
              residências. Projeto, execução e documentação com foco em segurança.
            </p>
            <div className="social-row">
              {site.social.instagram && (
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram da ARC"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              )}
              {site.social.linkedin && (
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn da ARC"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div>
            <h4>Serviços</h4>
            <ul className="footer-links">
              {serviceList.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link href={`/servicos/${service.slug}`}>{service.h1.split('—')[0].trim()}</Link>
                </li>
              ))}
              <li>
                <Link href="/servicos">Ver todos os serviços</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Institucional</h4>
            <ul className="footer-links">
              <li><Link href="/sobre-a-empresa">Sobre a empresa</Link></li>
              <li><Link href="/cobertura-nacional">Regiões atendidas</Link></li>
              <li><Link href="/atendimento">Cidades e bairros</Link></li>
              <li><Link href="/orcamento">Solicitar orçamento</Link></li>
              <li><Link href="/contato">Contato</Link></li>
              <li><Link href="/documentos">Documentos</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contato</h4>
            <ul className="footer-contact">
              <li>
                <Phone size={16} />
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  {site.phone.display} (WhatsApp)
                </a>
              </li>
              <li>
                <Mail size={16} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <MapPin size={16} />
                <span>
                  {site.address.street} — {site.address.city}, {site.address.state}
                  <br />
                  Filial: {site.branch.city}, {site.branch.state}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-cities">
          <p>Onde atendemos</p>
          <div className="footer-city-links">
            {areaServed.map((cidade) => {
              const slug = cidade
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/\s+/g, '-');
              return (
                <Link key={cidade} href={`/atendimento/${slug}`}>
                  {cidade}
                </Link>
              );
            })}
            <Link href="/atendimento" style={{ color: 'var(--accent)' }}>
              Ver todas as regiões
            </Link>
          </div>
        </div>

        <div className="footer-note">
          <span>Atuação exclusiva em baixa tensão (até 1 kV). Não executamos serviços em média ou alta tensão.</span>
          <span>{site.hours}</span>
        </div>

        <div className="footer-bottom">
          <span>© {year} {site.name}. Todos os direitos reservados.</span>
          <span>Instalações · Manutenção · SPDA</span>
        </div>
      </div>
    </footer>
  );
}
