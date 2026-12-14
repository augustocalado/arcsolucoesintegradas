import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Clock,
  Factory,
  House,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Store,
  Zap,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import PanelVisual from '@/components/PanelVisual';
import ServiceIcon from '@/components/ServiceIcon';
import { serviceList } from '@/data/seo-pages';
import { areaServed, compliance, site, whatsappLink, quoteMessage } from '@/data/site';

const segmentos = [
  {
    icon: House,
    title: 'Residências e condomínios',
    text: 'Adequação de quadros, circuitos dedicados, iluminação de áreas comuns e manutenção preventiva.',
  },
  {
    icon: Store,
    title: 'Comércio e varejo',
    text: 'Instalação de lojas, reformas, circuitos para climatização e manutenção fora do horário comercial.',
  },
  {
    icon: Stethoscope,
    title: 'Clínicas e escritórios',
    text: 'Circuitos estáveis para equipamentos sensíveis, organização de quadros e proteção contra surtos.',
  },
  {
    icon: Factory,
    title: 'Indústria leve e logística',
    text: 'Infraestrutura de baixa tensão para galpões, docas, iluminação e painéis de distribuição.',
  },
];

const etapas = [
  { title: 'Vistoria técnica', text: 'Levantamento no local, análise da carga e identificação de riscos.' },
  { title: 'Escopo e proposta', text: 'Serviços, materiais e prazos detalhados, sem surpresas.' },
  { title: 'Execução', text: 'Equipe técnica com identificação de circuitos e cuidado com a operação.' },
  { title: 'Testes e entrega', text: 'Medições, testes de funcionamento e registro do que foi executado.' },
  { title: 'Manutenção', text: 'Acompanhamento e plano preventivo para manter tudo seguro.' },
];

const faq = [
  {
    pergunta: 'A ARC trabalha com alta tensão?',
    resposta:
      'Não. Atuamos exclusivamente em baixa tensão, até 1 kV, incluindo instalações prediais, comerciais, residenciais e condominiais. Serviços em média ou alta tensão devem ser executados por empresa especializada nessa faixa ou pela concessionária.',
  },
  {
    pergunta: 'Vocês emitem laudo de SPDA?',
    resposta:
      'Sim. Executamos projeto, instalação, medição de aterramento e laudo do SPDA conforme a NBR 5419, com registro dos resultados encontrados.',
  },
  {
    pergunta: 'Qual a diferença entre SPDA e DPS?',
    resposta:
      'O SPDA protege a estrutura contra a descarga atmosférica direta. O DPS protege os circuitos e equipamentos contra os surtos que chegam pela rede elétrica ou de dados. Os dois trabalham juntos.',
  },
  {
    pergunta: 'Atendem residência ou só empresas?',
    resposta:
      'Atendemos os dois. A estrutura é a mesma: diagnóstico, proposta com escopo claro, execução e registro dos testes. O porte do serviço é que muda.',
  },
  {
    pergunta: 'Como funciona o orçamento?',
    resposta:
      'Você envia a necessidade pelo formulário ou WhatsApp. Quando o serviço exige, agendamos uma vistoria para medir e confirmar o escopo antes de fechar a proposta.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="reveal">
              <span className="hero-badge">
                <ShieldCheck size={16} />
                Baixa tensão · NBR 5410 · NBR 5419
              </span>

              <h1>
                Elétrica segura para sua empresa,{' '}
                <span className="highlight">da instalação ao SPDA.</span>
              </h1>

              <p className="hero-lead">
                Instalações elétricas, manutenção preventiva e corretiva e proteção contra descargas
                atmosféricas. Projeto, execução, testes e documentação — sempre em baixa tensão.
              </p>

              <div className="btn-row">
                <Link href="/orcamento" className="btn btn-accent btn-lg">
                  Solicitar orçamento <ArrowRight size={18} />
                </Link>
                <a
                  href={whatsappLink(quoteMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost-light btn-lg"
                >
                  <WhatsAppIcon size={19} color="#ffffff" />
                  WhatsApp
                </a>
              </div>

              <div className="hero-chips">
                <span className="hero-chip"><Check size={13} /> Instalação predial</span>
                <span className="hero-chip"><Check size={13} /> Manutenção</span>
                <span className="hero-chip"><Check size={13} /> SPDA e para-raios</span>
                <span className="hero-chip"><Check size={13} /> Aterramento e DPS</span>
              </div>
            </div>

            <PanelVisual />
          </div>

          <div className="stats-bar">
            <div className="stat">
              <strong>+15 anos</strong>
              <span>de experiência</span>
            </div>
            <div className="stat">
              <strong>2 bases</strong>
              <span>Guarulhos e São José</span>
            </div>
            <div className="stat">
              <strong>100%</strong>
              <span>baixa tensão</span>
            </div>
            <div className="stat">
              <strong>NBR 5410/5419</strong>
              <span>normas técnicas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de conformidade */}
      <section className="section section--tight section--white" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="compliance">
            {compliance.map((item) => (
              <div className="compliance-item" key={item.title}>
                <BadgeCheck size={20} />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">O que fazemos</span>
            <h2>Serviços elétricos do projeto à manutenção</h2>
            <p>
              Um único parceiro para instalar, corrigir e manter a infraestrutura elétrica — com escopo
              claro, equipe técnica e registro de cada etapa.
            </p>
          </div>

          <div className="grid grid-3">
            {serviceList.map((service) => (
              <article className="card" key={service.slug}>
                <span className="icon-box">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3>{service.h1.split('—')[0].trim()}</h3>
                <p>{service.summary}</p>
                <Link href={`/servicos/${service.slug}`} className="card-link">
                  Ver detalhes <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPDA */}
      <section className="section section--ink">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">SPDA · NBR 5419</span>
              <h2>Proteção contra raios tratada como sistema</h2>
              <p style={{ margin: '1.2rem 0 1.8rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.8 }}>
                Um para-raios isolado não protege a instalação inteira. Trabalhamos com captação,
                descidas, aterramento e DPS dimensionados em conjunto, além da medição de resistência e
                do laudo técnico que comprova o resultado.
              </p>

              <ul className="feature-list" style={{ marginBottom: '2rem' }}>
                <li><Check size={17} /> Avaliação de risco e nível de proteção</li>
                <li><Check size={17} /> Captação, descidas e aterramento dedicado</li>
                <li><Check size={17} /> DPS para quadros de energia e dados</li>
                <li><Check size={17} /> Medição de resistência e laudo do SPDA</li>
              </ul>

              <div className="btn-row">
                <Link href="/servicos/spda-para-raios" className="btn btn-accent">
                  Conhecer o serviço de SPDA <ArrowRight size={17} />
                </Link>
                <Link href="/orcamento" className="btn btn-ghost-light">
                  Pedir avaliação
                </Link>
              </div>
            </div>

            <div className="spda-visual">
              <div className="spda-diagram" aria-hidden="true">
                <div className="spda-node">
                  <Zap size={22} />
                  <div>
                    <strong>Captação</strong>
                    <span>Franklin, malha ou condutores naturais</span>
                  </div>
                </div>
                <div className="spda-connector" />
                <div className="spda-node">
                  <ArrowRight size={22} />
                  <div>
                    <strong>Descidas</strong>
                    <span>Dimensionadas e separadas da instalação</span>
                  </div>
                </div>
                <div className="spda-connector" />
                <div className="spda-node">
                  <MapPin size={22} />
                  <div>
                    <strong>Aterramento</strong>
                    <span>Malha e hastes com resistência medida</span>
                  </div>
                </div>
                <div className="spda-connector" />
                <div className="spda-node">
                  <ShieldCheck size={22} />
                  <div>
                    <strong>DPS e laudo</strong>
                    <span>Proteção de surtos e documentação técnica</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Segmentos */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Atendimento</span>
            <h2>Para quem trabalhamos</h2>
            <p>
              Cada ambiente tem uma exigência elétrica diferente. O diagnóstico muda o projeto — não o
              contrário.
            </p>
          </div>

          <div className="grid grid-4">
            {segmentos.map((segmento) => {
              const Icon = segmento.icon;
              return (
                <article className="card" key={segmento.title}>
                  <span className="icon-box icon-box--accent">
                    <Icon size={25} strokeWidth={1.8} />
                  </span>
                  <h3 style={{ fontSize: '1.1rem' }}>{segmento.title}</h3>
                  <p>{segmento.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Processo */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head section-head--left">
            <span className="eyebrow">Como trabalhamos</span>
            <h2>Da vistoria ao pós-serviço</h2>
            <p>
              Processo simples de acompanhar: você sabe o que será feito, quando e com qual resultado.
            </p>
          </div>

          <div className="steps">
            {etapas.map((etapa, index) => (
              <div className="step" key={etapa.title}>
                <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{etapa.title}</h3>
                <p>{etapa.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="section section--white">
        <div className="container">
          <div className="split">
            <div className="premium-image" style={{ position: 'relative' }}>
              <div
                style={{
                  borderRadius: 'var(--radius-lg)',
                  padding: '2.5rem',
                  background: 'linear-gradient(150deg, #edf4ff 0%, #ffffff 60%)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <span className="icon-box icon-box--ink">
                  <ClipboardCheck size={26} />
                </span>
                <h3 style={{ marginBottom: '0.6rem' }}>Escopo e limites claros</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  Antes de começar, você recebe o que está incluído, o que depende de terceiros e o que
                  está fora do escopo.
                </p>

                <ul className="feature-list">
                  <li><Check size={17} /> Instalação e manutenção em baixa tensão</li>
                  <li><Check size={17} /> SPDA, aterramento e DPS</li>
                  <li><Check size={17} /> Laudos e inspeções elétricas</li>
                  <li><Check size={17} /> Atendimento em Guarulhos, São José e região</li>
                </ul>

                <div className="callout" style={{ marginTop: '1.6rem' }}>
                  <ShieldCheck size={18} />
                  <span>
                    <strong>Não atuamos em alta tensão.</strong> Serviços acima de 1 kV são encaminhados
                    para especialistas ou para a concessionária.
                  </span>
                </div>
              </div>
            </div>

            <div>
              <span className="eyebrow">Por que a ARC</span>
              <h2>Segurança elétrica não combina com improviso</h2>
              <p style={{ margin: '1.2rem 0 1.8rem', color: 'var(--muted)', lineHeight: 1.8 }}>
                Trabalhamos com procedimento, identificação de circuitos e teste antes da entrega. É o
                que permite manter a instalação previsível hoje e fácil de manter amanhã.
              </p>

              <ul className="feature-list">
                <li><Check size={17} /> Diagnóstico antes do orçamento, sem serviço surpresa</li>
                <li><Check size={17} /> Circuitos identificados e documentados</li>
                <li><Check size={17} /> Equipe com formação técnica e prática em campo</li>
                <li><Check size={17} /> Comunicação direta por WhatsApp durante o serviço</li>
                <li><Check size={17} /> Manutenção programada para não parar sua operação</li>
              </ul>

              <div className="btn-row" style={{ marginTop: '2rem' }}>
                <Link href="/sobre-a-empresa" className="btn btn-primary">
                  Conhecer a ARC <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regiões */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Regiões atendidas</span>
            <h2>Duas bases para atender você</h2>
            <p>
              Matriz em Guarulhos e filial em São José dos Campos, com deslocamento para a Grande São
              Paulo, Alto Tietê e Vale do Paraíba.
            </p>
          </div>

          <div className="grid grid-2">
            <div className="card">
              <span className="icon-box"><MapPin size={25} /></span>
              <h3>Matriz Guarulhos</h3>
              <p>
                Base principal para a Grande São Paulo, Alto Tietê e região do aeroporto. Atendimento a
                comércios, condomínios e empresas.
              </p>
            </div>
            <div className="card">
              <span className="icon-box"><MapPin size={25} /></span>
              <h3>Filial São José dos Campos</h3>
              <p>
                Base no Vale do Paraíba para atender indústrias, clínicas, lojas e residências com
                deslocamento mais curto.
              </p>
            </div>
          </div>

          <div className="chip-row" style={{ justifyContent: 'center', marginTop: '2rem' }}>
            {areaServed.map((cidade) => (
              <span className="chip" key={cidade}>{cidade}</span>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link href="/atendimento" className="btn btn-outline">
              Ver todas as cidades <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--center">Dúvidas frequentes</span>
            <h2>Perguntas que recebemos com frequência</h2>
          </div>

          <div className="faq">
            {faq.map((item) => (
              <details key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--soft">
        <div className="container">
          <div className="cta-panel">
            <span className="hero-badge" style={{ marginBottom: '1.4rem' }}>
              <Clock size={15} /> Retorno em até 24h úteis
            </span>
            <h2>Precisa de um eletricista que documenta o que faz?</h2>
            <p>
              Envie o que você precisa e receba um diagnóstico com escopo, prazo e proposta. Sem
              compromisso.
            </p>
            <div className="btn-row">
              <Link href="/orcamento" className="btn btn-accent btn-lg">
                Solicitar orçamento <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappLink(quoteMessage())}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost-light btn-lg"
              >
                <Phone size={18} /> {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
