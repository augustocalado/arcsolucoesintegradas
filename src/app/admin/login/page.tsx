import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Logo from '@/components/Logo';
import { ADMIN_COOKIE, sessaoValida } from '@/lib/admin-auth';
import LoginForm from './LoginForm';

export const metadata: Metadata = {
  title: 'Entrar',
  robots: { index: false, follow: false, nocache: true },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const store = await cookies();

  if (await sessaoValida(store.get(ADMIN_COOKIE)?.value)) {
    redirect('/admin');
  }

  const destino = next && next.startsWith('/admin') && !next.startsWith('/admin/login') ? next : '/admin';

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-brand">
          <Logo size={52} href="/" />
        </div>

        <span className="eyebrow">Área restrita</span>
        <h1>Entrar no painel</h1>
        <p className="login-sub">
          Acesso interno da ARC Soluções Elétricas. Informe a senha para abrir documentos,
          propostas e ordens de serviço.
        </p>

        <LoginForm next={destino} />

        <Link href="/" className="login-back">
          <ArrowLeft size={14} /> Voltar ao site
        </Link>
      </div>
    </div>
  );
}
