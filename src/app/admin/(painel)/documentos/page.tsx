import type { Metadata } from 'next';
import DocumentoEditor from '@/components/documentos/DocumentoEditor';

export const metadata: Metadata = {
  title: 'Documentos',
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminDocumentosPage() {
  return <DocumentoEditor />;
}
