// Configurações centrais do site.
// Altere aqui marca, domínio e contatos — o restante do projeto consome estes dados.

export const site = {
  name: 'ARC Soluções Elétricas',
  shortName: 'ARC Elétrica',
  legalName: 'ARC Soluções Elétricas',
  url: 'https://arcsolucoeseletricas.com.br',
  tagline: 'Instalação, manutenção e SPDA em baixa tensão',
  description:
    'Instalações elétricas, manutenção preventiva e corretiva e SPDA (para-raios) para empresas, condomínios e residências. Atuação exclusiva em baixa tensão, conforme NBR 5410 e NBR 5419.',
  phone: {
    display: '(11) 97309-8174',
    whatsapp: '5511973098174',
    tel: '+5511973098174',
  },
  email: 'arcsolucoesintegradas@gmail.com',
  address: {
    street: 'Alameda Yayá',
    city: 'Guarulhos',
    state: 'SP',
    country: 'BR',
  },
  branch: {
    city: 'São José dos Campos',
    state: 'SP',
    country: 'BR',
  },
  hours: 'Segunda a sexta, das 8h às 18h',
  emergency: 'Plantão para emergências em dias úteis',
  social: {
    // Preencha com os perfis oficiais. Se ficarem vazios, os ícones não são exibidos.
    instagram: '',
    linkedin: '',
  },
} as const;

export const areaServed = [
  'São José dos Campos',
  'Guarulhos',
  'Jacareí',
  'Taubaté',
  'Caçapava',
  'Guaratinguetá',
  'Guararema',
  'Santa Isabel',
  'Aparecida',
] as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.phone.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function quoteMessage(context?: string) {
  const intro = 'Olá! Gostaria de um orçamento de serviço elétrico em baixa tensão.';
  return context ? `${intro} ${context}` : intro;
}

export const compliance = [
  {
    title: 'NBR 5410',
    text: 'Instalações elétricas de baixa tensão',
  },
  {
    title: 'NBR 5419',
    text: 'Proteção contra descargas atmosféricas (SPDA)',
  },
  {
    title: 'NR-10',
    text: 'Segurança em instalações e serviços em eletricidade',
  },
  {
    title: 'Até 1 kV',
    text: 'Atuação exclusiva em baixa tensão',
  },
] as const;
