import type { MetadataRoute } from 'next';
import { seoPages } from '@/data/seo-pages';
import { cidadesAtendimento } from '@/data/atendimento';

const BASE_URL = 'https://arcsolucoesintegradas.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }> = [
    { path: '', priority: 1, changeFrequency: 'weekly' },
    { path: '/servicos', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/orcamento', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/cobertura-nacional', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/atendimento', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/sobre-a-empresa', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/contato', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/servicos/cftv-inteligente', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/servicos/antenas-antifurto', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/servicos/controle-de-acesso', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/servicos/controle-acesso', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/servicos/manutencao-preventiva', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/servicos/manutencao', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/servicos/alarmes-empresariais', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/servicos/seguranca-para-redes-varejistas', priority: 0.8, changeFrequency: 'monthly' },
  ];

  const serviceRoutes = Object.keys(seoPages)
    .filter((slug) => !staticRoutes.some((route) => route.path === `/servicos/${slug}`))
    .map((slug) => ({
      path: `/servicos/${slug}`,
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    }));

  const cityRoutes = cidadesAtendimento.map((cidade) => ({
    path: `/atendimento/${cidade.slug}`,
    priority: cidade.prioridade === 1 ? 0.9 : cidade.prioridade === 2 ? 0.8 : 0.7,
    changeFrequency: 'monthly' as const,
  }));

  return [...staticRoutes, ...serviceRoutes, ...cityRoutes].map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
