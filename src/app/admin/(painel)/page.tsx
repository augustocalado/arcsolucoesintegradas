import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileCheck, FileText, Globe, Receipt, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Visão geral',
  robots: { index: false, follow: false, nocache: true },
};

const documentos = [
  {
    tipo: 'proposta',
    titulo: 'Proposta comercial',
    descricao: 'Envie valores, escopo, prazo e condições para o cliente aprovar.',
    Icone: FileText,
  },
  {
    tipo: 'os',
    titulo: 'Ordem de serviço',
    descricao: 'Autorize e registre a execução no local, com assinatura do cliente.',
    Icone: FileCheck,
  },
  {
    tipo: 'recibo',
    titulo: 'Recibo',
    descricao: 'Comprove o pagamento recebido, com valor e forma de pagamento.',
    Icone: Receipt,
  },
];

export default function AdminPage() {
  return (
    <div className="admin-dashboard">
      <div className="admin-head">
        <span className="eyebrow">Painel</span>
        <h1>Visão geral</h1>
        <p>
          Ferramentas internas da ARC. Aqui você monta documentos, imprime em A4 e reaproveita o
          cadastro de clientes.
        </p>
      </div>

      <section>
        <h2 className="admin-sec-title">Documentos</h2>
        <div className="admin-grid">
          {documentos.map(({ tipo, titulo, descricao, Icone }) => (
            <Link key={tipo} href={`/admin/documentos?tipo=${tipo}`} className="admin-card">
              <span className="admin-card-icon">
                <Icone size={20} />
              </span>
              <strong>{titulo}</strong>
              <p>{descricao}</p>
              <span className="admin-card-link">
                Abrir <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="admin-sec-title">Atalhos</h2>
        <div className="admin-grid admin-grid--2">
          <Link href="/" target="_blank" rel="noreferrer" className="admin-card">
            <span className="admin-card-icon">
              <Globe size={20} />
            </span>
            <strong>Site público</strong>
            <p>Abra a versão que o cliente vê: serviços, cidades, orçamento e contato.</p>
            <span className="admin-card-link">
              Abrir <ArrowRight size={15} />
            </span>
          </Link>

          <Link href="/admin/documentos" className="admin-card">
            <span className="admin-card-icon">
              <ShieldCheck size={20} />
            </span>
            <strong>Todos os documentos</strong>
            <p>Editor completo com cadastro de cliente, itens, totais e assinaturas.</p>
            <span className="admin-card-link">
              Abrir <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </section>

      <div className="admin-note">
        <strong>Como funciona</strong>
        <p>
          O rascunho e os clientes salvos ficam no navegador deste computador (armazenamento local).
          Para gerar PDF, clique em <em>Imprimir / PDF</em> e escolha “Salvar como PDF”. Para fazer
          backup da lista de clientes, use o mesmo navegador e não limpe os dados do site.
        </p>
      </div>
    </div>
  );
}
