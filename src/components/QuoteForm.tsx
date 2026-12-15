'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { serviceList } from '@/data/seo-pages';
import { site } from '@/data/site';

export default function QuoteForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const linhas = [
      'Olá! Em que podemos ajudar?',
      '',
      `Nome: ${data.get('nome')}`,
      `Empresa / condomínio: ${data.get('empresa') || '—'}`,
      `E-mail: ${data.get('email')}`,
      `Telefone: ${data.get('telefone')}`,
      `Cidade: ${data.get('cidade')}`,
      `Tipo de imóvel: ${data.get('imovel')}`,
      `Serviço: ${data.get('servico')}`,
      `Urgência: ${data.get('urgencia')}`,
      '',
      `O que precisa: ${data.get('detalhes') || '—'}`,
    ];

    const url = `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.7rem', marginBottom: '0.5rem' }}>Solicitar orçamento</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '1.8rem', fontSize: '0.95rem' }}>
        Preencha os dados e enviaremos a solicitação direto para o nosso WhatsApp. Retornamos em até
        24 horas úteis.
      </p>

      <div className="form-grid">
        <div className="grid grid-2" style={{ gap: '1.15rem' }}>
          <div className="field">
            <label htmlFor="nome">Nome *</label>
            <input id="nome" name="nome" type="text" required placeholder="Seu nome" autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="empresa">Empresa / condomínio</label>
            <input id="empresa" name="empresa" type="text" placeholder="Nome da empresa ou condomínio" autoComplete="organization" />
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: '1.15rem' }}>
          <div className="field">
            <label htmlFor="email">E-mail *</label>
            <input id="email" name="email" type="email" required placeholder="voce@empresa.com.br" autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="telefone">Telefone / WhatsApp *</label>
            <input id="telefone" name="telefone" type="tel" required placeholder="(11) 99999-9999" autoComplete="tel" />
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: '1.15rem' }}>
          <div className="field">
            <label htmlFor="cidade">Cidade *</label>
            <input id="cidade" name="cidade" type="text" required placeholder="Cidade do atendimento" autoComplete="address-level2" />
          </div>
          <div className="field">
            <label htmlFor="imovel">Tipo de imóvel *</label>
            <select id="imovel" name="imovel" required defaultValue="">
              <option value="" disabled>Selecione</option>
              <option>Residência</option>
              <option>Apartamento</option>
              <option>Comércio / loja</option>
              <option>Escritório / clínica</option>
              <option>Condomínio</option>
              <option>Indústria / galpão</option>
            </select>
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: '1.15rem' }}>
          <div className="field">
            <label htmlFor="servico">Serviço *</label>
            <select id="servico" name="servico" required defaultValue="">
              <option value="" disabled>Selecione o serviço</option>
              {serviceList.map((service) => (
                <option key={service.slug} value={service.h1}>
                  {service.h1}
                </option>
              ))}
              <option value="Outro / não sei">Outro / não sei</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="urgencia">Urgência</label>
            <select id="urgencia" name="urgencia" defaultValue="Planejamento">
              <option>Planejamento</option>
              <option>Nas próximas semanas</option>
              <option>Urgente (até 48h)</option>
              <option>Emergência</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="detalhes">O que você precisa? *</label>
          <textarea
            id="detalhes"
            name="detalhes"
            rows={4}
            required
            placeholder="Ex.: preciso trocar o disjuntor do chuveiro, revisar o quadro ou instalar 3 tomadas na cozinha."
          />
          <span className="field-hint">Descreva com suas palavras. Se tiver fotos do quadro ou do local, envie depois pelo WhatsApp.</span>
        </div>

        <button type="submit" className="btn btn-primary btn-lg btn-block">
          Enviar pelo WhatsApp <Send size={18} />
        </button>

        {sent && (
          <p role="status" className="callout">
            Se o WhatsApp não abriu automaticamente, chame no número {site.phone.display}.
          </p>
        )}

        <p className="field-hint" style={{ textAlign: 'center' }}>
          Instalações, manutenção e SPDA · Guarulhos, São José dos Campos e região.
        </p>
      </div>
    </form>
  );
}
