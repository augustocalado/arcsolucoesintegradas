'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, SESSION_DAYS, criarSessao, senhaConfere } from '@/lib/admin-auth';

export type EstadoLogin = { erro: string };

function destinoSeguro(valor: FormDataEntryValue | null) {
  const texto = typeof valor === 'string' ? valor : '';
  return texto.startsWith('/admin') && !texto.startsWith('/admin/login') ? texto : '/admin';
}

export async function entrar(_estado: EstadoLogin, formData: FormData): Promise<EstadoLogin> {
  const senha = String(formData.get('senha') ?? '').trim();
  const destino = destinoSeguro(formData.get('next'));

  if (!senhaConfere(senha)) {
    return { erro: 'Senha incorreta. Confira se há espaços ou letras maiúsculas e tente novamente.' };
  }

  const token = await criarSessao();
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });

  redirect(destino);
}

export async function sair() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect('/admin/login');
}
