import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Eye,
  HardHat,
  MapPin,
  ShieldCheck,
  Target,
  Users,
  X,
} from 'lucide-react';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Sobre a Empresa',
  description:
    'Conheça a ARC Soluções Elétricas: instalação, manutenção e SPDA em baixa tensão, com bases em Guarulhos e São José dos Campos.',
  alternates: { canonical: '/sobre-a-empresa' },
};

const valores = [
  {
    icon: Target,
    titulo: 'Missão',
    texto: 'Entregar instalações elétricas seguras e documentadas, com escopo claro e execução responsável.',
  },
  {
    icon: Eye,
    titulo: 'Visão',
    texto: 'Ser referência regional em serviços elétricos de baixa tensão pela qualidade e pela confiança.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Valores',
    texto: 'Segurança primeiro, transparência no orçamento e compromisso com o que foi combinado.',
  },
  {
    icon: Users,
    titulo: 'Equipe',
    texto: 'Profissionais com formação técnica, prática de campo e atenção às normas de segurança.',
  },
];

export default function SobreEmpresaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span className="current">Empresa</span>
          </nav>

          <span className="hero-badge">
            <BadgeCheck size={15} /> +15 anos de experiência
          </span>

          <h1>Elétrica com método, não com improviso</h1>
          <p>
            A ARC Soluções Elétricas atua em instalação, manutenção e SPDA em baixa tensão, com bases em
            Guarulhos e São José dos Campos. Nosso trabalho começa pelo diagnóstico e termina com o
            registro do que foi executado.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Nossa história</span>
              <h2 style={{ marginBottom: '1.3rem' }}>
                Da infraestrutura técnica à elétrica de ponta a ponta
              </h2>
              <div className="prose">
                <p>
                  A ARC nasceu atuando em infraestrutura técnica e, ao longo dos anos, passou a executar
                  também a base que sustenta qualquer operação: a instalação elétrica. Essa experiência
                  em campo mostrou um problema recorrente: quadros sem identificação, circuitos
                  sobrecarregados e serviços entregues sem documentação.
                </p>
                <p>
                  Foi para resolver isso que estruturamos o atendimento em etapas claras: vistoria,
                  escopo, execução, teste e entrega. Hoje atendemos empresas, condomínios, comércios,
                  clínicas e residências, com atuação exclusiva em baixa tensão.
                </p>
                <p>
                  A equipe trabalha com foco em segurança, organização e previsibilidade. Você sabe o que
                  será feito, quanto tempo leva e como a instalação ficará depois do serviço.
                </p>
              </div>
            </div>

            <div className="card" style={{ padding: '2.4rem' }}>
              <span className="icon-box icon-box--ink">
                <MapPin size={26} />
              </span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>Duas bases, uma operação</h3>
              <p style={{ marginBottom: '1.6rem' }}>
                Matriz em Guarulhos e filial em São José dos Campos, com atendimento regional e equipe
                técnica própria.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <div style={{ padding: '1rem', borderRadius: '10px', background: 'var(--bg)', border: '1px solid var(--border)' }}>
                  <strong style={{ display: 'block', color: 'var(--ink)', fontSize: '0.9rem' }}>Matriz Guarulhos</strong>
                  <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                    {site.address.street} — {site.address.city}, {site.address.state}
                  </span>
                </div>
                <div style={{ padding: '1rem', borderRadius: '10px', background: 'var(--bg)', border: '1px solid var(--border)' }}>
                  <strong style={{ display: 'block', color: 'var(--ink)', fontSize: '0.9rem' }}>Filial São José dos Campos</strong>
                  <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                    {site.branch.city}, {site.branch.state}
                  </span>
                </div>
              </div>

              <Link href="/cobertura-nacional" className="btn btn-outline btn-block" style={{ marginTop: '1.5rem' }}>
                Ver regiões atendidas <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">O que nos guia</span>
            <h2>Missão, visão e valores</h2>
          </div>

          <div className="grid grid-4">
            {valores.map((item) => {
              const Icon = item.icon;
              return (
                <div className="card" key={item.titulo}>
                  <span className="icon-box">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <h3 style={{ fontSize: '1.1rem' }}>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split" style={{ alignItems: 'flex-start' }}>
            <div>
              <span className="eyebrow">Limites claros</span>
              <h2 style={{ marginBottom: '1.2rem' }}>O que fazemos e o que não fazemos</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.8rem' }}>
                Ser específico evita expectativa errada. Nossa atuação é focada em baixa tensão, do
                serviço residencial ao quadro de uma empresa.
              </p>

              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="card" style={{ padding: '1.5rem' }}>
                  <span className="badge" style={{ marginBottom: '1rem' }}>Fazemos</span>
                  <ul className="feature-list" style={{ gap: '0.7rem' }}>
                    <li style={{ fontSize: '0.9rem' }}><Check size={15} /> Instalação e manutenção até 1 kV</li>
                    <li style={{ fontSize: '0.9rem' }}><Check size={15} /> SPDA, aterramento e DPS</li>
                    <li style={{ fontSize: '0.9rem' }}><Check size={15} /> Quadros, circuitos e iluminação</li>
                    <li style={{ fontSize: '0.9rem' }}><Check size={15} /> Laudos e inspeções</li>
                  </ul>
                </div>

                <div className="card" style={{ padding: '1.5rem' }}>
                  <span className="badge" style={{ marginBottom: '1rem', background: '#fdecec', color: '#b42318' }}>
                    Não fazemos
                  </span>
                  <ul className="feature-list" style={{ gap: '0.7rem' }}>
                    <li style={{ fontSize: '0.9rem' }}><X size={15} color="#b42318" /> Média e alta tensão</li>
                    <li style={{ fontSize: '0.9rem' }}><X size={15} color="#b42318" /> Subestações</li>
                    <li style={{ fontSize: '0.9rem' }}><X size={15} color="#b42318" /> Serviços na rede da concessionária</li>
                    <li style={{ fontSize: '0.9rem' }}><X size={15} color="#b42318" /> Reparos em equipamentos eletrônicos</li>
                  </ul>
                </div>
              </div>

              <div className="callout" style={{ marginTop: '1.5rem' }}>
                <HardHat size={18} />
                <span>
                  Segurança em primeiro lugar: serviços executados com procedimento, identificação de
                  circuitos e teste antes da entrega.
                </span>
              </div>
            </div>

            <div>
              <span className="eyebrow">Como entregamos</span>
              <h2 style={{ marginBottom: '1.2rem' }}>O padrão de cada serviço</h2>

              <ul className="feature-list" style={{ gap: '1rem' }}>
                <li><Check size={17} /> Diagnóstico no local antes do orçamento final</li>
                <li><Check size={17} /> Proposta com escopo, materiais e prazo detalhados</li>
                <li><Check size={17} /> Identificação dos circuitos e organização do quadro</li>
                <li><Check size={17} /> Testes de continuidade, isolamento e funcionamento</li>
                <li><Check size={17} /> Registro do serviço e orientação de uso</li>
                <li><Check size={17} /> Opção de contrato de manutenção preventiva</li>
              </ul>

              <div className="btn-row" style={{ marginTop: '2rem' }}>
                <Link href="/orcamento" className="btn btn-primary">
                  Solicitar orçamento <ArrowRight size={17} />
                </Link>
                <Link href="/servicos" className="btn btn-outline">
                  Ver serviços
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <h2>Quer conhecer a equipe antes de contratar?</h2>
            <p>
              Agende uma conversa ou uma vistoria. Explicamos o diagnóstico e o escopo sem compromisso.
            </p>
            <div className="btn-row">
              <Link href="/contato" className="btn btn-accent">
                Falar com a ARC <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
