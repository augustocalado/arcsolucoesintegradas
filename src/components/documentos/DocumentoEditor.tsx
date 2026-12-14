'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Plus, Printer, Save, Trash2, RotateCcw, FileText } from 'lucide-react';
import { site } from '@/data/site';

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

type Tipo = 'proposta' | 'os' | 'recibo';

type Item = {
  id: string;
  descricao: string;
  qtd: string;
  unidade: string;
  valor: string;
};

type Doc = {
  tipo: Tipo;
  numero: string;
  data: string;
  validade: string;
  clienteId: string;
  nome: string;
  documento: string;
  contato: string;
  telefone: string;
  email: string;
  cep: string;
  logradouro: string;
  numeroEnd: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  objeto: string;
  itens: Item[];
  desconto: string;
  pagamento: string;
  prazo: string;
  garantia: string;
  observacoes: string;
  responsavel: string;
  registro: string;
  valorRecibo: string;
  formaPagamento: string;
};

type Cliente = {
  id: string;
  nome: string;
  documento: string;
  contato: string;
  telefone: string;
  email: string;
  cep: string;
  logradouro: string;
  numeroEnd: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
};

const TIPOS: { id: Tipo; label: string; titulo: string; tituloDoc: string; sigla: string }[] = [
  { id: 'proposta', label: 'Proposta / Orçamento', titulo: 'Proposta comercial', tituloDoc: 'PROPOSTA COMERCIAL', sigla: 'PROP' },
  { id: 'os', label: 'Ordem de serviço', titulo: 'Ordem de serviço', tituloDoc: 'ORDEM DE SERVIÇO', sigla: 'OS' },
  { id: 'recibo', label: 'Recibo', titulo: 'Recibo', tituloDoc: 'RECIBO', sigla: 'REC' },
];

const DRAFT_KEY = 'arc:documentos:rascunho';
const CLIENTS_KEY = 'arc:documentos:clientes';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function hoje() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

function emDias(dias: number) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

function gerarNumero(tipo: Tipo) {
  const info = TIPOS.find((t) => t.id === tipo) ?? TIPOS[0];
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${info.sigla}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

function formatarData(iso: string) {
  if (!iso) return '—';
  const [ano, mes, dia] = iso.split('-');
  if (!ano || !mes || !dia) return iso;
  return `${dia}/${mes}/${ano}`;
}

function numero(valor: string) {
  const limpo = (valor || '').replace(/[^\d,.-]/g, '').trim();
  if (!limpo) return 0;
  const normalizado = limpo.replace(/\./g, '').replace(',', '.');
  const n = Number(normalizado);
  return Number.isFinite(n) ? n : 0;
}

function novoItem(): Item {
  return { id: uid(), descricao: '', qtd: '1', unidade: 'un', valor: '' };
}

function novoDoc(tipo: Tipo = 'proposta'): Doc {
  return {
    tipo,
    numero: '',
    data: '',
    validade: '',
    clienteId: '',
    nome: '',
    documento: '',
    contato: '',
    telefone: '',
    email: '',
    cep: '',
    logradouro: '',
    numeroEnd: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: 'SP',
    objeto: '',
    itens: [novoItem()],
    desconto: '',
    pagamento: '50% na aprovação da proposta e 50% na entrega do serviço.',
    prazo: 'A combinar após a aprovação.',
    garantia: '12 meses para o serviço executado, conforme NBR 5410 e boas práticas de instalação.',
    observacoes: '',
    responsavel: '',
    registro: '',
    valorRecibo: '',
    formaPagamento: 'PIX',
  };
}

/* ------------------------------------------------------------------ */
/* Componente                                                          */
/* ------------------------------------------------------------------ */

export default function DocumentoEditor() {
  const [doc, setDoc] = useState<Doc>(() => novoDoc());
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [aviso, setAviso] = useState('');

  const tipoInfo = TIPOS.find((t) => t.id === doc.tipo) ?? TIPOS[0];

  /* Carrega rascunho e clientes do navegador */
  useEffect(() => {
    let inicial = novoDoc();

    try {
      const rascunho = localStorage.getItem(DRAFT_KEY);
      if (rascunho) inicial = { ...inicial, ...(JSON.parse(rascunho) as Partial<Doc>) };
      const salvos = localStorage.getItem(CLIENTS_KEY);
      if (salvos) setClientes(JSON.parse(salvos) as Cliente[]);
    } catch {
      /* ignora dados corrompidos */
    }

    if (!inicial.numero) inicial.numero = gerarNumero(inicial.tipo);
    if (!inicial.data) inicial.data = hoje();
    if (!inicial.validade) inicial.validade = emDias(15);
    if (!Array.isArray(inicial.itens) || inicial.itens.length === 0) inicial.itens = [novoItem()];

    /* Permite abrir direto em um modelo: /admin/documentos?tipo=os */
    const tipoParam = new URLSearchParams(window.location.search).get('tipo');
    if (tipoParam && TIPOS.some((t) => t.id === tipoParam)) {
      inicial = { ...inicial, tipo: tipoParam as Tipo, numero: gerarNumero(tipoParam as Tipo) };
    }

    setDoc(inicial);
    setCarregado(true);
  }, []);

  /* Salva rascunho automaticamente */
  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(doc));
    } catch {
      /* armazenamento cheio ou bloqueado */
    }
  }, [doc, carregado]);

  function alterar<K extends keyof Doc>(campo: K, valor: Doc[K]) {
    setDoc((atual) => ({ ...atual, [campo]: valor }));
  }

  function alterarTipo(tipo: Tipo) {
    setDoc((atual) => ({
      ...atual,
      tipo,
      numero: atual.numero ? atual.numero : gerarNumero(tipo),
    }));
  }

  function novoDocumento() {
    setAviso('');
    setDoc((atual) => {
      const base = novoDoc(atual.tipo);
      return {
        ...base,
        numero: gerarNumero(atual.tipo),
        data: hoje(),
        validade: emDias(15),
        // mantém o responsável técnico, que é sempre o mesmo
        responsavel: atual.responsavel,
        registro: atual.registro,
      };
    });
  }

  /* Itens */
  function adicionarItem() {
    setDoc((atual) => ({ ...atual, itens: [...atual.itens, novoItem()] }));
  }

  function atualizarItem(id: string, campo: keyof Item, valor: string) {
    setDoc((atual) => ({
      ...atual,
      itens: atual.itens.map((item) => (item.id === id ? { ...item, [campo]: valor } : item)),
    }));
  }

  function removerItem(id: string) {
    setDoc((atual) => ({
      ...atual,
      itens: atual.itens.length === 1 ? [novoItem()] : atual.itens.filter((item) => item.id !== id),
    }));
  }

  /* Totais */
  const totais = useMemo(() => {
    const subtotal = doc.itens.reduce((soma, item) => soma + numero(item.qtd) * numero(item.valor), 0);
    const desconto = numero(doc.desconto);
    const total = Math.max(0, subtotal - desconto);
    return { subtotal, desconto, total };
  }, [doc.itens, doc.desconto]);

  /* Clientes */
  function dadosDoCliente(): Omit<Cliente, 'id'> {
    return {
      nome: doc.nome,
      documento: doc.documento,
      contato: doc.contato,
      telefone: doc.telefone,
      email: doc.email,
      cep: doc.cep,
      logradouro: doc.logradouro,
      numeroEnd: doc.numeroEnd,
      complemento: doc.complemento,
      bairro: doc.bairro,
      cidade: doc.cidade,
      uf: doc.uf,
    };
  }

  function salvarCliente() {
    if (!doc.nome.trim()) {
      setAviso('Informe o nome do cliente antes de salvar.');
      return;
    }

    const dados = dadosDoCliente();
    const id = doc.clienteId || uid();
    const lista = [{ id, ...dados }, ...clientes.filter((c) => c.id !== id)];

    setClientes(lista);
    setDoc((atual) => ({ ...atual, clienteId: id }));
    try {
      localStorage.setItem(CLIENTS_KEY, JSON.stringify(lista));
      setAviso('Cliente salvo neste navegador.');
    } catch {
      setAviso('Não foi possível salvar o cliente neste navegador.');
    }
  }

  function carregarCliente(id: string) {
    if (!id) {
      setDoc((atual) => ({ ...atual, clienteId: '' }));
      return;
    }

    const cliente = clientes.find((c) => c.id === id);
    if (!cliente) return;

    const dados: Omit<Cliente, 'id'> = {
      nome: cliente.nome,
      documento: cliente.documento,
      contato: cliente.contato,
      telefone: cliente.telefone,
      email: cliente.email,
      cep: cliente.cep,
      logradouro: cliente.logradouro,
      numeroEnd: cliente.numeroEnd,
      complemento: cliente.complemento,
      bairro: cliente.bairro,
      cidade: cliente.cidade,
      uf: cliente.uf,
    };

    setDoc((atual) => ({ ...atual, clienteId: cliente.id, ...dados }));
    setAviso('');
  }

  function excluirCliente() {
    if (!doc.clienteId) return;
    const lista = clientes.filter((c) => c.id !== doc.clienteId);
    setClientes(lista);
    setDoc((atual) => ({ ...atual, clienteId: '' }));
    try {
      localStorage.setItem(CLIENTS_KEY, JSON.stringify(lista));
      setAviso('Cliente removido do cadastro.');
    } catch {
      setAviso('Não foi possível atualizar o cadastro.');
    }
  }

  const itensValidos = doc.itens.filter((item) => item.descricao.trim() || numero(item.valor) > 0);
  const valorRecibo = numero(doc.valorRecibo);

  return (
    <div className="doc-page">
      <div className="doc-editor">
        <div className="doc-toolbar">
          <div className="container doc-toolbar-inner">
            <div className="doc-tabs" role="tablist" aria-label="Tipo de documento">
              {TIPOS.map((tipo) => (
                <button
                  key={tipo.id}
                  type="button"
                  role="tab"
                  aria-selected={doc.tipo === tipo.id}
                  className={`doc-tab${doc.tipo === tipo.id ? ' is-active' : ''}`}
                  onClick={() => alterarTipo(tipo.id)}
                >
                  {tipo.label}
                </button>
              ))}
            </div>

            <div className="doc-actions">
              <select
                aria-label="Carregar cliente cadastrado"
                className="doc-select"
                value={doc.clienteId}
                onChange={(e) => carregarCliente(e.target.value)}
              >
                <option value="">Cliente cadastrado…</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nome}
                  </option>
                ))}
              </select>

              <button type="button" className="btn btn-outline btn-sm" onClick={salvarCliente}>
                <Save size={15} /> Salvar cliente
              </button>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={excluirCliente}
                disabled={!doc.clienteId}
                aria-label="Excluir cliente do cadastro"
              >
                <Trash2 size={15} />
              </button>

              <button type="button" className="btn btn-outline btn-sm" onClick={novoDocumento}>
                <RotateCcw size={15} /> Novo
              </button>

              <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
                <Printer size={15} /> Imprimir / PDF
              </button>
            </div>
          </div>
        </div>

        <div className="container doc-editor-body">
          <div className="doc-intro">
            <div>
              <span className="eyebrow">Documentos</span>
              <h1 style={{ fontSize: '2rem', margin: '0.4rem 0 0.6rem' }}>{tipoInfo.titulo}</h1>
              <p style={{ color: 'var(--muted)', maxWidth: '640px' }}>
                Preencha os dados, salve o cliente se quiser reutilizar e clique em imprimir. O
                documento sai em A4, sem menus, pronto para assinar.
              </p>
            </div>
            <div className="doc-number">
              <span>Nº</span>
              <input
                value={doc.numero}
                onChange={(e) => alterar('numero', e.target.value)}
                aria-label="Número do documento"
              />
              <span>Data</span>
              <input
                type="date"
                value={doc.data}
                onChange={(e) => alterar('data', e.target.value)}
                aria-label="Data do documento"
              />
            </div>
          </div>

          {aviso && <p className="doc-aviso" role="status">{aviso}</p>}

          {/* Cliente */}
          <section className="form-card doc-card">
            <h2 className="doc-card-title">
              <FileText size={18} /> Cliente
            </h2>

            <div className="form-grid">
              <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                <div className="field">
                  <label htmlFor="nome">Nome / razão social *</label>
                  <input id="nome" value={doc.nome} onChange={(e) => alterar('nome', e.target.value)} placeholder="Cliente" />
                </div>
                <div className="field">
                  <label htmlFor="documento">CPF / CNPJ</label>
                  <input id="documento" value={doc.documento} onChange={(e) => alterar('documento', e.target.value)} placeholder="000.000.000-00" />
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                <div className="field">
                  <label htmlFor="contato">Contato no local</label>
                  <input id="contato" value={doc.contato} onChange={(e) => alterar('contato', e.target.value)} placeholder="Quem recebe a equipe" />
                </div>
                <div className="field">
                  <label htmlFor="telefone">Telefone / WhatsApp</label>
                  <input id="telefone" value={doc.telefone} onChange={(e) => alterar('telefone', e.target.value)} placeholder="(11) 99999-9999" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="email">E-mail</label>
                <input id="email" type="email" value={doc.email} onChange={(e) => alterar('email', e.target.value)} placeholder="cliente@empresa.com.br" />
              </div>

              <div className="grid grid-3" style={{ gap: '1.15rem' }}>
                <div className="field">
                  <label htmlFor="logradouro">Endereço</label>
                  <input id="logradouro" value={doc.logradouro} onChange={(e) => alterar('logradouro', e.target.value)} placeholder="Rua / avenida" />
                </div>
                <div className="field">
                  <label htmlFor="numeroEnd">Número</label>
                  <input id="numeroEnd" value={doc.numeroEnd} onChange={(e) => alterar('numeroEnd', e.target.value)} placeholder="123" />
                </div>
                <div className="field">
                  <label htmlFor="complemento">Complemento</label>
                  <input id="complemento" value={doc.complemento} onChange={(e) => alterar('complemento', e.target.value)} placeholder="Sala, bloco…" />
                </div>
              </div>

              <div className="grid grid-3" style={{ gap: '1.15rem' }}>
                <div className="field">
                  <label htmlFor="bairro">Bairro</label>
                  <input id="bairro" value={doc.bairro} onChange={(e) => alterar('bairro', e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="cidade">Cidade</label>
                  <input id="cidade" value={doc.cidade} onChange={(e) => alterar('cidade', e.target.value)} />
                </div>
                <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                  <div className="field">
                    <label htmlFor="uf">UF</label>
                    <input id="uf" value={doc.uf} onChange={(e) => alterar('uf', e.target.value)} maxLength={2} />
                  </div>
                  <div className="field">
                    <label htmlFor="cep">CEP</label>
                    <input id="cep" value={doc.cep} onChange={(e) => alterar('cep', e.target.value)} placeholder="00000-000" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Objeto */}
          <section className="form-card doc-card">
            <h2 className="doc-card-title">
              <FileText size={18} /> {doc.tipo === 'recibo' ? 'Referente a' : 'Objeto'}
            </h2>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="objeto">
                  {doc.tipo === 'recibo' ? 'Serviço pago' : 'Descrição do serviço ou fornecimento'}
                </label>
                <textarea
                  id="objeto"
                  rows={3}
                  value={doc.objeto}
                  onChange={(e) => alterar('objeto', e.target.value)}
                  placeholder="Ex.: Instalação de quadro de distribuição, circuitos dedicados e SPDA em baixa tensão."
                />
              </div>

              {doc.tipo === 'recibo' ? (
                <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                  <div className="field">
                    <label htmlFor="valorRecibo">Valor recebido (R$)</label>
                    <input
                      id="valorRecibo"
                      inputMode="decimal"
                      value={doc.valorRecibo}
                      onChange={(e) => alterar('valorRecibo', e.target.value)}
                      placeholder="0,00"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="formaPagamento">Forma de pagamento</label>
                    <input
                      id="formaPagamento"
                      value={doc.formaPagamento}
                      onChange={(e) => alterar('formaPagamento', e.target.value)}
                      placeholder="PIX, dinheiro, transferência…"
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {doc.tipo !== 'recibo' && (
              <>
                <h3 className="doc-subtitle">Itens, serviços e materiais</h3>
                <div className="doc-items-wrap">
                  <table className="doc-items">
                    <thead>
                      <tr>
                        <th style={{ width: '46%' }}>Descrição</th>
                        <th style={{ width: '9%' }}>Qtd</th>
                        <th style={{ width: '9%' }}>Un.</th>
                        <th style={{ width: '15%' }}>Valor unit.</th>
                        <th style={{ width: '15%' }}>Total</th>
                        <th style={{ width: '6%' }} aria-label="Ações" />
                      </tr>
                    </thead>
                    <tbody>
                      {doc.itens.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <input
                              value={item.descricao}
                              onChange={(e) => atualizarItem(item.id, 'descricao', e.target.value)}
                              placeholder="Serviço ou material"
                              aria-label="Descrição do item"
                            />
                          </td>
                          <td>
                            <input
                              value={item.qtd}
                              onChange={(e) => atualizarItem(item.id, 'qtd', e.target.value)}
                              inputMode="decimal"
                              aria-label="Quantidade"
                            />
                          </td>
                          <td>
                            <input
                              value={item.unidade}
                              onChange={(e) => atualizarItem(item.id, 'unidade', e.target.value)}
                              aria-label="Unidade"
                            />
                          </td>
                          <td>
                            <input
                              value={item.valor}
                              onChange={(e) => atualizarItem(item.id, 'valor', e.target.value)}
                              inputMode="decimal"
                              placeholder="0,00"
                              aria-label="Valor unitário"
                            />
                          </td>
                          <td className="doc-item-total">{brl.format(numero(item.qtd) * numero(item.valor))}</td>
                          <td>
                            <button
                              type="button"
                              className="doc-item-remove"
                              onClick={() => removerItem(item.id)}
                              aria-label="Remover item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="doc-items-foot">
                  <button type="button" className="btn btn-outline btn-sm" onClick={adicionarItem}>
                    <Plus size={15} /> Adicionar item
                  </button>

                  <div className="doc-totals">
                    <div>
                      <span>Subtotal</span>
                      <strong>{brl.format(totais.subtotal)}</strong>
                    </div>
                    <div>
                      <span>Desconto (R$)</span>
                      <input
                        value={doc.desconto}
                        onChange={(e) => alterar('desconto', e.target.value)}
                        inputMode="decimal"
                        placeholder="0,00"
                        aria-label="Desconto em reais"
                      />
                    </div>
                    <div className="doc-total">
                      <span>Total</span>
                      <strong>{brl.format(totais.total)}</strong>
                    </div>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* Condições */}
          {doc.tipo !== 'recibo' && (
            <section className="form-card doc-card">
              <h2 className="doc-card-title">
                <FileText size={18} /> Condições
              </h2>

              <div className="form-grid">
                <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                  {doc.tipo === 'proposta' && (
                    <div className="field">
                      <label htmlFor="validade">Validade da proposta</label>
                      <input id="validade" type="date" value={doc.validade} onChange={(e) => alterar('validade', e.target.value)} />
                    </div>
                  )}
                  <div className="field">
                    <label htmlFor="prazo">Prazo de execução</label>
                    <input id="prazo" value={doc.prazo} onChange={(e) => alterar('prazo', e.target.value)} />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="pagamento">Condições de pagamento</label>
                  <textarea id="pagamento" rows={2} value={doc.pagamento} onChange={(e) => alterar('pagamento', e.target.value)} />
                </div>

                <div className="field">
                  <label htmlFor="garantia">Garantia</label>
                  <textarea id="garantia" rows={2} value={doc.garantia} onChange={(e) => alterar('garantia', e.target.value)} />
                </div>

                <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                  <div className="field">
                    <label htmlFor="responsavel">Responsável técnico</label>
                    <input id="responsavel" value={doc.responsavel} onChange={(e) => alterar('responsavel', e.target.value)} placeholder="Nome" />
                  </div>
                  <div className="field">
                    <label htmlFor="registro">CREA / CFT</label>
                    <input id="registro" value={doc.registro} onChange={(e) => alterar('registro', e.target.value)} placeholder="Registro profissional" />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="observacoes">Observações</label>
                  <textarea
                    id="observacoes"
                    rows={3}
                    value={doc.observacoes}
                    onChange={(e) => alterar('observacoes', e.target.value)}
                    placeholder="Materiais não inclusos, acesso ao local, condições de pagamento, etc."
                  />
                </div>
              </div>
            </section>
          )}

          {doc.tipo === 'recibo' && (
            <section className="form-card doc-card">
              <h2 className="doc-card-title">
                <FileText size={18} /> Responsável
              </h2>
              <div className="grid grid-2" style={{ gap: '1.15rem' }}>
                <div className="field">
                  <label htmlFor="responsavel">Responsável técnico</label>
                  <input id="responsavel" value={doc.responsavel} onChange={(e) => alterar('responsavel', e.target.value)} placeholder="Nome" />
                </div>
                <div className="field">
                  <label htmlFor="registro">CREA / CFT</label>
                  <input id="registro" value={doc.registro} onChange={(e) => alterar('registro', e.target.value)} placeholder="Registro profissional" />
                </div>
              </div>
            </section>
          )}

          <p className="field-hint" style={{ margin: '0 0 3rem' }}>
            Os dados ficam salvos apenas neste navegador. Para imprimir em PDF, use “Imprimir” e escolha
            “Salvar como PDF”. O documento sai sem menus, em A4, com campos de assinatura.
          </p>
        </div>
      </div>

      {/* ----------------------------- Impressão ----------------------------- */}
      <article className="doc-print">
        <header className="dp-head">
          <Image
            src="/images/logo_arc.png"
            alt="ARC"
            width={435}
            height={291}
            className="dp-logo"
            priority
          />
          <div className="dp-empresa">
            <strong>{site.name}</strong>
            <span>
              {site.address.street} — {site.address.city}/{site.address.state}
            </span>
            <span>
              {site.phone.display} · {site.email}
            </span>
          </div>
          <div className="dp-meta">
            <span>
              Nº <strong>{doc.numero || '—'}</strong>
            </span>
            <span>{formatarData(doc.data)}</span>
          </div>
        </header>

        <h1 className="dp-titulo">{tipoInfo.tituloDoc}</h1>

        <section className="dp-sec">
          <h2>Cliente</h2>
          <div className="dp-grid">
            <div>
              <span>Nome / razão social</span>
              <strong>{doc.nome || '—'}</strong>
            </div>
            <div>
              <span>CPF / CNPJ</span>
              <strong>{doc.documento || '—'}</strong>
            </div>
            <div>
              <span>Contato</span>
              <strong>{doc.contato || '—'}</strong>
            </div>
            <div>
              <span>Telefone</span>
              <strong>{doc.telefone || '—'}</strong>
            </div>
            <div className="dp-span-2">
              <span>Endereço</span>
              <strong>
                {[
                  [doc.logradouro, doc.numeroEnd].filter(Boolean).join(', '),
                  doc.complemento,
                  doc.bairro,
                  [doc.cidade, doc.uf].filter(Boolean).join('/'),
                  doc.cep ? `CEP ${doc.cep}` : '',
                ]
                  .filter(Boolean)
                  .join(' — ') || '—'}
              </strong>
            </div>
            <div className="dp-span-2">
              <span>E-mail</span>
              <strong>{doc.email || '—'}</strong>
            </div>
          </div>
        </section>

        {doc.tipo === 'recibo' ? (
          <>
            <section className="dp-sec">
              <h2>Declaração</h2>
              <p className="dp-texto">
                Recebi de <strong>{doc.nome || '—'}</strong>
                {doc.documento ? `, inscrito(a) no CPF/CNPJ ${doc.documento}` : ''}, a importância de{' '}
                <strong>{brl.format(valorRecibo)}</strong>, referente a{' '}
                {doc.objeto || 'serviço elétrico executado'}, em baixa tensão.
              </p>
              <p className="dp-texto">
                Forma de pagamento: <strong>{doc.formaPagamento || '—'}</strong>.
              </p>
            </section>

            <section className="dp-sec dp-sec--valor">
              <div>
                <span>Valor recebido</span>
                <strong>{brl.format(valorRecibo)}</strong>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="dp-sec">
              <h2>Objeto</h2>
              <p className="dp-texto">{doc.objeto || '—'}</p>
            </section>

            <section className="dp-sec">
              <h2>Itens e valores</h2>
              <table className="dp-table">
                <thead>
                  <tr>
                    <th style={{ width: '6%' }}>#</th>
                    <th>Descrição</th>
                    <th style={{ width: '9%' }}>Qtd</th>
                    <th style={{ width: '9%' }}>Un.</th>
                    <th style={{ width: '17%' }}>Valor unit.</th>
                    <th style={{ width: '17%' }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {itensValidos.length === 0 && (
                    <tr>
                      <td colSpan={6}>Nenhum item informado.</td>
                    </tr>
                  )}
                  {itensValidos.map((item, indice) => (
                    <tr key={item.id}>
                      <td>{indice + 1}</td>
                      <td>{item.descricao || '—'}</td>
                      <td>{item.qtd || '—'}</td>
                      <td>{item.unidade || '—'}</td>
                      <td className="dp-right">{brl.format(numero(item.valor))}</td>
                      <td className="dp-right">{brl.format(numero(item.qtd) * numero(item.valor))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="dp-totais">
                <div>
                  <span>Subtotal</span>
                  <strong>{brl.format(totais.subtotal)}</strong>
                </div>
                <div>
                  <span>Desconto</span>
                  <strong>{brl.format(totais.desconto)}</strong>
                </div>
                <div className="dp-total">
                  <span>Total</span>
                  <strong>{brl.format(totais.total)}</strong>
                </div>
              </div>
            </section>

            <section className="dp-sec">
              <h2>Condições</h2>
              <div className="dp-grid">
                {doc.tipo === 'proposta' && (
                  <div>
                    <span>Validade da proposta</span>
                    <strong>{formatarData(doc.validade)}</strong>
                  </div>
                )}
                <div>
                  <span>Prazo de execução</span>
                  <strong>{doc.prazo || '—'}</strong>
                </div>
                <div className="dp-span-2">
                  <span>Pagamento</span>
                  <strong>{doc.pagamento || '—'}</strong>
                </div>
                <div className="dp-span-2">
                  <span>Garantia</span>
                  <strong>{doc.garantia || '—'}</strong>
                </div>
                {doc.observacoes && (
                  <div className="dp-span-2">
                    <span>Observações</span>
                    <strong>{doc.observacoes}</strong>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {doc.tipo === 'os' && (
          <section className="dp-sec">
            <h2>Autorização</h2>
            <p className="dp-texto">
              O cliente autoriza a execução dos serviços descritos nesta ordem, exclusivamente em baixa
              tensão (até 1 kV), com acesso ao local e às condições informadas acima.
            </p>
          </section>
        )}

        {doc.tipo === 'proposta' && (
          <section className="dp-sec">
            <h2>Aprovação</h2>
            <p className="dp-texto">
              A aprovação desta proposta autoriza a execução dos serviços nas condições descritas. A
              atuação é exclusiva em baixa tensão (até 1 kV), conforme NBR 5410 e NR-10.
            </p>
          </section>
        )}

        <section className="dp-assinaturas">
          <div className="dp-assinatura">
            <span className="dp-linha" />
            <strong>{doc.responsavel || site.name}</strong>
            <span>{doc.registro ? `CREA/CFT ${doc.registro}` : 'Responsável técnico'}</span>
          </div>
          <div className="dp-assinatura">
            <span className="dp-linha" />
            <strong>{doc.nome || 'Cliente'}</strong>
            <span>{doc.tipo === 'recibo' ? 'Pagador' : 'Cliente / responsável'}</span>
          </div>
        </section>

        <p className="dp-local">
          {[doc.cidade, doc.uf].filter(Boolean).join('/') || 'Guarulhos/SP'}, {formatarData(doc.data)}
        </p>

        <footer className="dp-rodape">
          <span>
            {site.name} — atendimento exclusivo em baixa tensão (até 1 kV). Documento gerado
            eletronicamente.
          </span>
          <span>
            {site.phone.display} · {site.email}
          </span>
        </footer>
      </article>
    </div>
  );
}
