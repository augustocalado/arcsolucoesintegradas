'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Link from 'next/link';
import Logo from './Logo';

const links = [
  { href: '/', label: 'Início' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/servicos/spda-para-raios', label: 'SPDA' },
  { href: '/sobre-a-empresa', label: 'Empresa' },
  { href: '/cobertura-nacional', label: 'Regiões' },
  { href: '/contato', label: 'Contato' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Logo />

          <nav className="desktop-nav" aria-label="Navegação principal">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
            <Link href="/orcamento" className="btn btn-primary btn-sm">
              <Phone size={15} />
              Orçamento
            </Link>
          </nav>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      <div
        id="menu-mobile"
        className={`mobile-nav${open ? ' open' : ''}`}
        aria-hidden={!open}
      >
        <nav aria-label="Navegação mobile">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/orcamento" className="btn btn-primary" onClick={() => setOpen(false)}>
            Solicitar orçamento
          </Link>
        </nav>
        <p className="mobile-nav-note">
          Atendimento exclusivo em baixa tensão (até 1 kV).
          <br />
          Guarulhos · São José dos Campos e região.
        </p>
      </div>
    </>
  );
}
