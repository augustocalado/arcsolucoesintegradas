import type { Metadata } from 'next';
import DocumentoEditor from '@/components/documentos/DocumentoEditor';

export const metadata: Metadata = {
  title: 'Documentos — Proposta, ordem de serviço e recibo',
  description: 'Gerador interno de propostas, ordens de serviço e recibos da ARC Soluções Elétricas.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function DocumentosPage() {
  return <DocumentoEditor />;
}
