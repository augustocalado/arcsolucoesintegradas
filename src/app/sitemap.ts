import type { MetadataRoute } from 'next';
import { seoPages } from '@/data/seo-pages';
import { cidadesAtendimento } from '@/data/atendimento';
import { site } from '@/data/site';

const BASE_URL = site.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }> = [
    { path: '', priority: 1, changeFrequency: 'weekly' },
    { path: '/servicos', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/orcamento', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/atendimento', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/cobertura-nacional', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/sobre-a-empresa', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/contato', priority: 0.7, changeFrequency: 'monthly' },
  ];

  const serviceRoutes = Object.keys(seoPages).map((slug) => ({
    path: `/servicos/${slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));

  const cityRoutes = cidadesAtendimento.map((cidade) => ({
    path: `/atendimento/${cidade.slug}`,
    priority: cidade.prioridade === 1 ? 0.9 : cidade.prioridade === 2 ? 0.8 : 0.7,
    changeFrequency: 'monthly' as const,
  }));

  return [...staticRoutes, ...serviceRoutes, ...cityRoutes].map(
    ({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })
  );
}
