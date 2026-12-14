const encoder = new TextEncoder();

export const ADMIN_COOKIE = 'arc_admin';
export const SESSION_DAYS = 7;

/** Senha do painel: definida em .env.local (ADMIN_PASSWORD). */
export function adminPassword() {
  return process.env.ADMIN_PASSWORD || 'arc2026';
}

function secret() {
  return process.env.ADMIN_SECRET || `arc-admin:${adminPassword()}`;
}

function toBase64Url(bytes: Uint8Array) {
  let binario = '';
  for (const byte of bytes) binario += String.fromCharCode(byte);
  return btoa(binario).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function assinar(valor: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const assinatura = await crypto.subtle.sign('HMAC', key, encoder.encode(valor));
  return toBase64Url(new Uint8Array(assinatura));
}

function iguais(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diferenca = 0;
  for (let i = 0; i < a.length; i += 1) {
    diferenca |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diferenca === 0;
}

/** Compara a senha informada com a senha do painel. */
export function senhaConfere(valor: string) {
  return iguais(valor, adminPassword());
}

export async function criarSessao(dias = SESSION_DAYS) {
  const expira = Date.now() + dias * 24 * 60 * 60 * 1000;
  const dados = `admin.${expira}`;
  const assinatura = await assinar(dados);
  return `${dados}.${assinatura}`;
}

export async function sessaoValida(token: string | undefined) {
  if (!token) return false;
  const partes = token.split('.');
  if (partes.length !== 3) return false;

  const [escopo, expira, assinatura] = partes;
  if (escopo !== 'admin') return false;
  if (!expira || !Number.isFinite(Number(expira)) || Number(expira) < Date.now()) return false;

  const esperada = await assinar(`${escopo}.${expira}`);
  return iguais(esperada, assinatura);
}
