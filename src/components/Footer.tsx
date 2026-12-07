import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--c-dark-blue)', borderTop: '1px solid var(--c-blue-accent)', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container grid grid-cols-4">
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Image 
              src="/images/logo_arc_dark_bg.png" 
              alt="ARC Soluções Integradas" 
              width={160} 
              height={55} 
              style={{ height: '44px', width: 'auto', objectFit: 'contain' }} 
            />
          </Link>
          <p style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            Especialistas em Segurança Eletrônica Corporativa para Redes Varejistas. Atendimento nacional com padrão enterprise.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', color: 'var(--c-white)' }}>Soluções</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><Link href="/servicos/cftv-inteligente" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>CFTV Corporativo</Link></li>
            <li><Link href="/servicos/controle-acesso" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Controle de Acesso</Link></li>
            <li><Link href="/servicos/antenas-antifurto" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Antenas Antifurto</Link></li>
            <li><Link href="/servicos/manutencao" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Manutenção Preventiva</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', color: 'var(--c-white)' }}>Institucional</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><Link href="/sobre-a-empresa" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Sobre a Empresa</Link></li>
            <li><Link href="/cobertura-nacional" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Atendimento Nacional</Link></li>
            <li><Link href="/atendimento" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Onde Atendemos</Link></li>
            <li><Link href="/servicos" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>SLA Garantido</Link></li>
            <li><Link href="/contato" style={{ color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>Trabalhe Conosco</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', color: 'var(--c-white)' }}>Contato</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>
              <Phone size={16} style={{ color: 'var(--c-neon-blue)' }} />
              <a href="https://wa.me/5511973098174" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>(11) 97309-8174 (WhatsApp)</a>
            </li>
            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>
              <Mail size={16} style={{ color: 'var(--c-neon-blue)' }} />
              <a href="mailto:arcsolucoesintegradas@gmail.com" style={{ color: 'inherit' }}>arcsolucoesintegradas@gmail.com</a>
            </li>
            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: 'var(--c-metallic-light)', fontSize: '0.875rem' }}>
              <MapPin size={16} style={{ color: 'var(--c-neon-blue)', marginTop: '2px', flexShrink: 0 }} />
              <span>Alameda Yayá - Guarulhos, SP</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container" style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--c-blue-accent)' }}>
        <p style={{ color: 'var(--c-metallic-light)', fontSize: '0.8rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
          Onde atendemos
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem' }}>
          {[
            { nome: 'São José dos Campos', slug: 'sao-jose-dos-campos' },
            { nome: 'Guarulhos', slug: 'guarulhos' },
            { nome: 'Jacareí', slug: 'jacarei' },
            { nome: 'Taubaté', slug: 'taubate' },
            { nome: 'Caçapava', slug: 'cacapava' },
            { nome: 'Guaratinguetá', slug: 'guaratingueta' },
            { nome: 'Guararema', slug: 'guararema' },
            { nome: 'Santa Isabel', slug: 'santa-isabel' },
            { nome: 'Aparecida', slug: 'aparecida' },
          ].map((cidade) => (
            <Link
              key={cidade.slug}
              href={`/atendimento/${cidade.slug}`}
              style={{ color: 'var(--c-metallic-light)', fontSize: '0.8rem' }}
            >
              {cidade.nome}
            </Link>
          ))}
          <Link href="/atendimento" style={{ color: 'var(--c-neon-blue)', fontSize: '0.8rem', fontWeight: 600 }}>
            Ver todas as regiões
          </Link>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--c-blue-accent)', textAlign: 'center', color: 'var(--c-metallic)', fontSize: '0.75rem' }}>
        <p>&copy; {new Date().getFullYear()} ARC Soluções Integradas. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
