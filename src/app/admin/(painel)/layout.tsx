import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { LogOut } from 'lucide-react';
import Logo from '@/components/Logo';
import { ADMIN_COOKIE, sessaoValida } from '@/lib/admin-auth';
import { sair } from '../actions';

export const metadata: Metadata = {
  title: 'Painel',
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const store = await cookies();
  const logado = await sessaoValida(store.get(ADMIN_COOKIE)?.value);

  if (!logado) {
    redirect('/admin/login');
  }

  return (
    <div className="admin-shell">
      <header className="admin-bar">
        <div className="container admin-bar-inner">
          <div className="admin-brand">
            <Logo size={40} href="/admin" />
            <span className="admin-badge">Painel</span>
          </div>

          <nav className="admin-nav" aria-label="Navegação do painel">
            <Link href="/admin">Visão geral</Link>
            <Link href="/admin/documentos">Documentos</Link>
            <Link href="/" target="_blank" rel="noreferrer">
              Ver site
            </Link>
          </nav>

          <form action={sair}>
            <button type="submit" className="btn btn-outline btn-sm">
              <LogOut size={15} /> Sair
            </button>
          </form>
        </div>
      </header>

      <div className="container admin-body">{children}</div>
    </div>
  );
}
