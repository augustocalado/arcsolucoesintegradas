import { redirect } from 'next/navigation';

/** Endereço antigo: mantém quem salvou o link funcionando. */
export default function DocumentosPage() {
  redirect('/admin/documentos');
}
