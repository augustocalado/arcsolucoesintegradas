// Dados das páginas regionais de atendimento (SEO local).

export type ServicoAtendimento = {
  titulo: string;
  href: string;
  descricao: string;
};

export type CidadeAtendimento = {
  slug: string;
  nome: string;
  uf: string;
  regiao: string;
  base: string;
  prioridade: number;
  title: string;
  description: string;
  h1: string;
  subtitulo: string;
  resumo: string;
  paragrafos: string[];
  destaques: { titulo: string; texto: string }[];
  bairros: string[];
  servicos: string[];
  faq: { pergunta: string; resposta: string }[];
  cta: string;
};

export const servicosPorHref: Record<string, ServicoAtendimento> = {
  '/servicos/instalacao-eletrica-baixa-tensao': {
    titulo: 'Instalação elétrica',
    href: '/servicos/instalacao-eletrica-baixa-tensao',
    descricao: 'Circuitos, tomadas, iluminação e quadros executados conforme a NBR 5410.',
  },
  '/servicos/manutencao-eletrica': {
    titulo: 'Manutenção elétrica',
    href: '/servicos/manutencao-eletrica',
    descricao: 'Inspeção, termografia e reparo de quadros e circuitos, preventivo e corretivo.',
  },
  '/servicos/spda-para-raios': {
    titulo: 'SPDA e para-raios',
    href: '/servicos/spda-para-raios',
    descricao: 'Projeto, instalação, medição e laudo de SPDA conforme a NBR 5419.',
  },
  '/servicos/aterramento-e-dps': {
    titulo: 'Aterramento e DPS',
    href: '/servicos/aterramento-e-dps',
    descricao: 'Aterramento medido e proteção contra surtos para equipamentos sensíveis.',
  },
  '/servicos/quadros-e-qgbt': {
    titulo: 'Quadros e QGBT',
    href: '/servicos/quadros-e-qgbt',
    descricao: 'Montagem e adequação de quadros com circuitos identificados e proteções corretas.',
  },
  '/servicos/laudos-e-inspecoes': {
    titulo: 'Laudos e inspeções',
    href: '/servicos/laudos-e-inspecoes',
    descricao: 'Relatório com medições, registro fotográfico e prioridades de correção.',
  },
  '/servicos/iluminacao-e-eficiencia': {
    titulo: 'Iluminação e eficiência',
    href: '/servicos/iluminacao-e-eficiencia',
    descricao: 'Iluminação LED, setorização e sensores para reduzir o consumo.',
  },
  '/servicos/projetos-eletricos': {
    titulo: 'Projetos elétricos',
    href: '/servicos/projetos-eletricos',
    descricao: 'Dimensionamento, memorial e diagrama para obras, reformas e ampliações.',
  },
  '/servicos/emergencia-e-plantao': {
    titulo: 'Emergência elétrica',
    href: '/servicos/emergencia-e-plantao',
    descricao: 'Diagnóstico e reparo de curtos, quedas e disjuntores desarmando.',
  },
};

export const cidadesAtendimento: CidadeAtendimento[] = [
  {
    slug: 'sao-jose-dos-campos',
    nome: 'São José dos Campos',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 1,
    title: 'Eletricista em São José dos Campos',
    description:
      'Instalação elétrica, manutenção e SPDA em São José dos Campos. Filial própria no Vale do Paraíba para atender residências, clínicas, comércios e indústrias em baixa tensão.',
    h1: 'Eletricista em São José dos Campos',
    subtitulo:
      'Filial própria no Vale do Paraíba para instalação, manutenção e SPDA em imóveis residenciais, comerciais e industriais de baixa tensão.',
    resumo:
      'A filial de São José dos Campos aproxima a equipe da ARC do dia a dia de quem precisa resolver elétrica com agilidade — do Jardim Aquarius ao Parque Industrial.',
    paragrafos: [
      'São José dos Campos reúne indústrias, clínicas, condomínios e um comércio forte no Centro e na região sul. Cada perfil exige um cuidado diferente: a indústria precisa de quadros com reserva e circuitos bem identificados; a clínica precisa de estabilidade para equipamentos sensíveis; a residência precisa de adequação segura, sem gambiarra.',
      'Com base na cidade, a vistoria e a manutenção acontecem sem depender de deslocamento da capital. Isso reduz o tempo entre o chamado e o atendimento, especialmente em serviços de emergência e em contratos de manutenção preventiva.',
    ],
    destaques: [
      {
        titulo: 'Base local no Vale',
        texto: 'Equipe na região para vistoria, execução e manutenção com deslocamento mais curto.',
      },
      {
        titulo: 'SPDA para galpões e prédios',
        texto: 'Projeto, instalação, medição de aterramento e laudo conforme a NBR 5419.',
      },
      {
        titulo: 'Manutenção programada',
        texto: 'Visitas fora do horário comercial para não interromper clínicas, lojas e escritórios.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Aquarius',
      'Jardim Satélite',
      'Urbanova',
      'Bosque dos Eucaliptos',
      'Vila Adyana',
      'Jardim Esplanada',
      'Eugênio de Melo',
      'Parque Industrial',
      'Alto da Ponte',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/spda-para-raios',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem indústria em São José dos Campos?',
        resposta:
          'Sim, dentro da faixa de baixa tensão (até 1 kV). Executamos quadros, circuitos, iluminação, aterramento e SPDA em galpões e unidades industriais. Demandas de média ou alta tensão não fazem parte do escopo.',
      },
      {
        pergunta: 'Quanto tempo leva para agendar uma vistoria?',
        resposta:
          'Em geral, a vistoria é agendada em poucos dias úteis, conforme a região e a agenda da equipe. Serviços urgentes são avaliados caso a caso pelo WhatsApp.',
      },
      {
        pergunta: 'Emitem laudo de SPDA na cidade?',
        resposta:
          'Sim. Realizamos a inspeção, a medição de resistência de aterramento e o laudo do SPDA com registro dos resultados.',
      },
    ],
    cta: 'Falar com a equipe em São José dos Campos',
  },

  {
    slug: 'guarulhos',
    nome: 'Guarulhos',
    uf: 'SP',
    regiao: 'Grande São Paulo',
    base: 'Guarulhos',
    prioridade: 1,
    title: 'Eletricista em Guarulhos',
    description:
      'Eletricista em Guarulhos para instalação elétrica, manutenção, quadros e SPDA. Matriz da ARC com atendimento a comércios, condomínios, galpões e residências em baixa tensão.',
    h1: 'Eletricista em Guarulhos',
    subtitulo:
      'Matriz da ARC em Guarulhos para atender comércios, condomínios, galpões logísticos e residências com serviço elétrico documentado.',
    resumo:
      'Guarulhos concentra comércio, logística e condomínios em uma área extensa. A matriz da ARC fica na cidade, o que encurta o caminho entre o chamado e a execução.',
    paragrafos: [
      'Da região central aos bairros próximos ao aeroporto, a demanda elétrica muda bastante: lojas precisam de circuitos para climatização e vitrines; galpões precisam de quadros organizados e iluminação eficiente; condomínios precisam de manutenção preventiva nas áreas comuns.',
      'A equipe da matriz realiza o levantamento no local, propõe o escopo e executa com identificação de circuitos e testes. Quando o serviço envolve reforma, também é possível alinhar a elétrica com a obra e com a instalação de equipamentos.',
    ],
    destaques: [
      {
        titulo: 'Matriz na cidade',
        texto: 'Estrutura principal em Guarulhos, com deslocamento rápido para a Grande São Paulo.',
      },
      {
        titulo: 'Comércio e logística',
        texto: 'Experiência com lojas, galpões, docas e áreas de grande circulação.',
      },
      {
        titulo: 'Quadros organizados',
        texto: 'Adequação de quadros antigos, instalação de DR e DPS e identificação dos circuitos.',
      },
    ],
    bairros: [
      'Centro',
      'Gopoúva',
      'Vila Augusta',
      'Jardim Maia',
      'Taboão',
      'Pimentas',
      'Cumbica',
      'Vila Galvão',
      'Bonsucesso',
      'Jardim Presidente Dutra',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/quadros-e-qgbt',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem empresas e condomínios em Guarulhos?',
        resposta:
          'Sim. Atendemos comércios, escritórios, galpões, clínicas e condomínios, com proposta detalhada e possibilidade de contrato de manutenção.',
      },
      {
        pergunta: 'É possível fazer o serviço fora do horário comercial?',
        resposta:
          'Sim. Para lojas e clínicas, programamos a intervenção fora do expediente para não interromper o atendimento.',
      },
      {
        pergunta: 'O orçamento é gratuito?',
        resposta:
          'A solicitação é gratuita. Quando o serviço exige vistoria técnica, o deslocamento e o diagnóstico são informados antes do agendamento.',
      },
    ],
    cta: 'Falar com a matriz em Guarulhos',
  },

  {
    slug: 'jacarei',
    nome: 'Jacareí',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 2,
    title: 'Eletricista em Jacareí',
    description:
      'Eletricista em Jacareí para instalação elétrica, manutenção, aterramento e SPDA. Atendimento em baixa tensão para indústrias, comércios e residências da cidade.',
    h1: 'Eletricista em Jacareí',
    subtitulo:
      'Atendimento a partir da filial de São José dos Campos para Jacareí, com foco em manutenção, instalação e proteção elétrica.',
    resumo:
      'Jacareí combina um polo industrial forte com bairros residenciais e comércio de bairro. O serviço elétrico precisa acompanhar essa mistura.',
    paragrafos: [
      'No Parque Meia Lua e na região central, é comum encontrar instalações que cresceram junto com o imóvel: circuitos sobrecarregados, quadros sem identificação e emendas fora de padrão. Na indústria, o foco está na continuidade e na proteção de equipamentos.',
      'A equipe da ARC avalia o que existe hoje, mede a carga e propõe o que precisa ser corrigido. Quando o imóvel está em reforma, o projeto elétrico entra antes da execução para evitar retrabalho.',
    ],
    destaques: [
      {
        titulo: 'Diagnóstico antes da obra',
        texto: 'Levantamento de carga e identificação de riscos antes de fechar o escopo.',
      },
      {
        titulo: 'Aterramento e DPS',
        texto: 'Medição de aterramento e proteção contra surtos para equipamentos sensíveis.',
      },
      {
        titulo: 'Atendimento regional',
        texto: 'Base em São José dos Campos, com deslocamento para toda Jacareí.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Califórnia',
      'Jardim Paraíso',
      'Cidade Salvador',
      'Parque Meia Lua',
      'Jardim Colinas',
      'Vila Formosa',
      'Jardim Primavera',
    ],
    servicos: [
      '/servicos/manutencao-eletrica',
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/aterramento-e-dps',
    ],
    faq: [
      {
        pergunta: 'Vocês fazem manutenção em indústrias de Jacareí?',
        resposta:
          'Sim, em instalações de baixa tensão. Para média e alta tensão, não executamos o serviço.',
      },
      {
        pergunta: 'A ARC instala DPS em quadros existentes?',
        resposta:
          'Sim. Avaliamos o quadro e o espaço disponível, instalamos o DPS e verificamos a proteção e o aterramento.',
      },
      {
        pergunta: 'Atendem residências na cidade?',
        resposta:
          'Sim. Instalação, manutenção, adequação de quadro e iluminação em casas e apartamentos.',
      },
    ],
    cta: 'Solicitar atendimento em Jacareí',
  },

  {
    slug: 'taubate',
    nome: 'Taubaté',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 2,
    title: 'Eletricista em Taubaté',
    description:
      'Eletricista em Taubaté para instalação elétrica, manutenção, quadros e iluminação LED. Serviços em baixa tensão para empresas, condomínios e residências.',
    h1: 'Eletricista em Taubaté',
    subtitulo:
      'Instalação e manutenção elétrica em baixa tensão para o comércio, as indústrias e os condomínios de Taubaté.',
    resumo:
      'Taubaté tem um parque industrial relevante e um comércio tradicional forte. O atendimento elétrico precisa unir agilidade e documentação.',
    paragrafos: [
      'Em lojas e restaurantes, o maior problema costuma ser a carga de climatização e a falta de circuitos dedicados. Em condomínios, a manutenção preventiva evita falhas em iluminação de áreas comuns, portões e quadros. Em residências, a adequação de tomadas, DR e aterramento traz segurança para a rotina.',
      'O atendimento é organizado por etapa: vistoria, proposta, execução e registro dos testes. Em serviços maiores, o projeto elétrico orienta a obra e evita que a instalação seja refeita depois.',
    ],
    destaques: [
      {
        titulo: 'Comércio e restaurantes',
        texto: 'Circuitos dedicados para climatização, cozinhas e vitrines, com quadro organizado.',
      },
      {
        titulo: 'Iluminação eficiente',
        texto: 'Troca para LED com setorização e sensores para reduzir o consumo.',
      },
      {
        titulo: 'Relatório de testes',
        texto: 'Registro do que foi medido e executado ao final do serviço.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim das Nações',
      'Parque Aeroporto',
      'Itapeva',
      'Parque Urupês',
      'Jardim Eulália',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/iluminacao-e-eficiencia',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem restaurantes e lojas em Taubaté?',
        resposta:
          'Sim. Avaliamos a carga de equipamentos, a necessidade de circuitos dedicados e a proteção do quadro.',
      },
      {
        pergunta: 'A manutenção pode ser contratada de forma recorrente?',
        resposta:
          'Sim. Montamos um plano de visitas conforme o porte e o uso da instalação, com escopo e periodicidade definidos.',
      },
      {
        pergunta: 'Vocês executam projeto e obra?',
        resposta:
          'Sim, quando o escopo inclui as duas etapas. Também é possível contratar apenas o projeto.',
      },
    ],
    cta: 'Solicitar eletricista em Taubaté',
  },

  {
    slug: 'cacapava',
    nome: 'Caçapava',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 2,
    title: 'Eletricista em Caçapava',
    description:
      'Eletricista em Caçapava para instalação, manutenção elétrica e aterramento. Atendimento em baixa tensão para residências, comércios e condomínios da região.',
    h1: 'Eletricista em Caçapava',
    subtitulo:
      'Serviços elétricos em baixa tensão para casas, chácaras, comércios e condomínios de Caçapava e entorno.',
    resumo:
      'Entre São José dos Campos e Taubaté, Caçapava tem uma mistura de área urbana e chácaras — e a instalação elétrica precisa ser pensada para cada caso.',
    paragrafos: [
      'Em residências e chácaras, é comum a necessidade de circuitos para bombas, iluminação externa e oficinas. No comércio, o foco é a adequação de quadros e a proteção de equipamentos. Em todos os casos, o aterramento e a proteção contra surtos merecem atenção especial.',
      'A equipe da ARC atende a cidade a partir da filial de São José dos Campos, com vistoria agendada e proposta detalhada. O serviço é executado com identificação de circuitos e testes antes da entrega.',
    ],
    destaques: [
      {
        titulo: 'Residências e chácaras',
        texto: 'Circuitos para bombas, iluminação externa e áreas de apoio, com proteção adequada.',
      },
      {
        titulo: 'Aterramento medido',
        texto: 'Verificação da resistência de aterramento e correção do que estiver fora do padrão.',
      },
      {
        titulo: 'Atendimento agendado',
        texto: 'Vistoria e execução programadas para não depender de improviso.',
      },
    ],
    bairros: [
      'Centro',
      'Vila Menino Jesus',
      'Jardim Caçapava',
      'Jardim Primavera',
      'Vila Paraíso',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/aterramento-e-dps',
    ],
    faq: [
      {
        pergunta: 'Atendem chácaras e sítios em Caçapava?',
        resposta:
          'Sim, dentro da faixa de baixa tensão. Avaliamos a distância, a carga e a proteção necessária para a instalação.',
      },
      {
        pergunta: 'Vocês emitem laudo de aterramento?',
        resposta:
          'Realizamos a medição e registramos os valores no relatório técnico do serviço.',
      },
      {
        pergunta: 'Qual o prazo para um serviço simples?',
        resposta:
          'Serviços simples costumam ser agendados em poucos dias úteis. O prazo é confirmado após a vistoria e o escopo.',
      },
    ],
    cta: 'Solicitar atendimento em Caçapava',
  },

  {
    slug: 'guaratingueta',
    nome: 'Guaratinguetá',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 3,
    title: 'Eletricista em Guaratinguetá',
    description:
      'Eletricista em Guaratinguetá para instalação elétrica, manutenção, quadros e SPDA. Atendimento em baixa tensão para empresas e residências.',
    h1: 'Eletricista em Guaratinguetá',
    subtitulo:
      'Instalação e manutenção elétrica em baixa tensão para o comércio, as escolas, os condomínios e as residências de Guaratinguetá.',
    resumo:
      'Guaratinguetá tem um centro comercial ativo e bairros residenciais consolidados. A manutenção preventiva é o caminho mais curto para evitar falhas.',
    paragrafos: [
      'Em imóveis mais antigos, é comum encontrar quadros sem identificação, tomadas sem aterramento e circuitos que foram sendo acrescentados ao longo dos anos. A adequação começa pelo diagnóstico e passa pelo dimensionamento correto das proteções.',
      'A ARC atende a cidade a partir da filial de São José dos Campos. Para empresas e condomínios, o serviço pode incluir inspeção periódica, termografia e relatório com prioridades de correção.',
    ],
    destaques: [
      {
        titulo: 'Adequação de imóveis antigos',
        texto: 'Substituição de quadros, organização de circuitos e instalação de DR e DPS.',
      },
      {
        titulo: 'Inspeção com relatório',
        texto: 'Registro fotográfico e medições para orientar a manutenção.',
      },
      {
        titulo: 'SPDA e aterramento',
        texto: 'Proteção contra descargas e medição de resistência conforme NBR 5419.',
      },
    ],
    bairros: [
      'Centro',
      'Campo do Galvão',
      'Pedregulho',
      'Jardim do Vale',
      'Vila Paraíba',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/laudos-e-inspecoes',
    ],
    faq: [
      {
        pergunta: 'Vocês fazem adequação de quadro antigo?',
        resposta:
          'Sim. Avaliamos a capacidade, o estado dos componentes e a possibilidade de reaproveitamento antes de propor a substituição.',
      },
      {
        pergunta: 'Atendem condomínios?',
        resposta:
          'Sim. Áreas comuns, iluminação, quadros e sistemas de proteção podem ser incluídos em contrato de manutenção.',
      },
      {
        pergunta: 'A ARC atende alta tensão?',
        resposta:
          'Não. Somente baixa tensão, até 1 kV.',
      },
    ],
    cta: 'Solicitar eletricista em Guaratinguetá',
  },

  {
    slug: 'guararema',
    nome: 'Guararema',
    uf: 'SP',
    regiao: 'Alto Tietê',
    base: 'Guarulhos',
    prioridade: 2,
    title: 'Eletricista em Guararema',
    description:
      'Eletricista em Guararema para instalação, manutenção e aterramento elétrico. Atendimento em baixa tensão para pousadas, comércios, condomínios e residências.',
    h1: 'Eletricista em Guararema',
    subtitulo:
      'Serviços elétricos em baixa tensão para pousadas, restaurantes, chácaras e residências de Guararema.',
    resumo:
      'Guararema recebe visitantes o ano todo e tem muitas pousadas, restaurantes e chácaras. A instalação elétrica precisa ser segura e discreta.',
    paragrafos: [
      'Em pousadas e restaurantes, a carga de climatização, aquecimento e cozinha exige circuitos dedicados e quadros com reserva. Em chácaras e residências, a iluminação externa, as bombas e os equipamentos de lazer pedem proteção contra surtos e aterramento em ordem.',
      'O atendimento é feito a partir da base de Guarulhos, com vistoria agendada. Para locais afastados do centro, avaliamos o deslocamento junto com o escopo.',
    ],
    destaques: [
      {
        titulo: 'Pousadas e restaurantes',
        texto: 'Circuitos para climatização e cozinha, com quadro dimensionado para a operação.',
      },
      {
        titulo: 'Áreas externas',
        texto: 'Iluminação, bombas e tomadas externas com proteção adequada.',
      },
      {
        titulo: 'Proteção contra surtos',
        texto: 'DPS e aterramento para reduzir danos a equipamentos sensíveis.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Dulce',
      'Bairro do Lambari',
      'Ipiranga',
      'Itapema',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/aterramento-e-dps',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem pousadas e restaurantes em Guararema?',
        resposta:
          'Sim. Avaliamos a carga da operação e indicamos os circuitos e proteções necessários.',
      },
      {
        pergunta: 'Atendem chácaras fora do centro?',
        resposta:
          'Sim, com deslocamento avaliado junto com o escopo do serviço.',
      },
      {
        pergunta: 'É possível fazer manutenção antes da alta temporada?',
        resposta:
          'Sim. Recomendamos programar a inspeção com antecedência para corrigir pontos críticos antes do aumento de movimento.',
      },
    ],
    cta: 'Solicitar atendimento em Guararema',
  },

  {
    slug: 'santa-isabel',
    nome: 'Santa Isabel',
    uf: 'SP',
    regiao: 'Alto Tietê',
    base: 'Guarulhos',
    prioridade: 3,
    title: 'Eletricista em Santa Isabel',
    description:
      'Eletricista em Santa Isabel para instalação elétrica, manutenção, quadros e aterramento. Serviços em baixa tensão para residências, comércios e condomínios.',
    h1: 'Eletricista em Santa Isabel',
    subtitulo:
      'Instalação e manutenção elétrica em baixa tensão para residências, comércios, chácaras e condomínios de Santa Isabel.',
    resumo:
      'Santa Isabel cresce com condomínios e chácaras, enquanto o centro mantém o comércio de bairro. Cada tipo de imóvel tem uma necessidade elétrica.',
    paragrafos: [
      'Em condomínios, a prioridade costuma ser iluminação de áreas comuns, portões e quadros organizados. Em chácaras, bombas, iluminação externa e oficinas pedem circuitos independentes e proteção adequada. No comércio, a adequação de tomadas e a proteção de equipamentos resolvem boa parte dos problemas.',
      'A ARC atende a cidade a partir de Guarulhos, com vistoria e proposta detalhada. O serviço inclui identificação de circuitos e testes de funcionamento antes da entrega.',
    ],
    destaques: [
      {
        titulo: 'Condomínios e chácaras',
        texto: 'Iluminação externa, bombas e circuitos independentes com proteção.',
      },
      {
        titulo: 'Quadros identificados',
        texto: 'Organização de circuitos, instalação de DR e DPS e teste de carga.',
      },
      {
        titulo: 'Atendimento na região',
        texto: 'Deslocamento a partir da base de Guarulhos, com agenda confirmada.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Cruzeiro',
      'Vila Nova',
      'Bairro dos Prados',
      'Jardim Primavera',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/quadros-e-qgbt',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem condomínios em Santa Isabel?',
        resposta:
          'Sim. Áreas comuns, quadros, iluminação e manutenção preventiva podem ser incluídos no escopo.',
      },
      {
        pergunta: 'O serviço inclui a troca de quadro?',
        resposta:
          'Quando necessário, sim. Avaliamos a capacidade e a condição do quadro antes de indicar a substituição.',
      },
      {
        pergunta: 'Vocês trabalham com alta tensão?',
        resposta:
          'Não. A atuação é exclusivamente em baixa tensão, até 1 kV.',
      },
    ],
    cta: 'Solicitar atendimento em Santa Isabel',
  },

  {
    slug: 'aparecida',
    nome: 'Aparecida',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 3,
    title: 'Eletricista em Aparecida',
    description:
      'Eletricista em Aparecida para instalação elétrica, manutenção e iluminação. Atendimento em baixa tensão para hotéis, pousadas, comércios e residências.',
    h1: 'Eletricista em Aparecida',
    subtitulo:
      'Serviços elétricos em baixa tensão para o comércio, a rede hoteleira e as residências de Aparecida.',
    resumo:
      'Aparecida recebe grande fluxo de visitantes. Hotéis, pousadas, restaurantes e lojas precisam de instalações que aguentem a temporada sem falhas.',
    paragrafos: [
      'A operação hoteleira e comercial exige atenção à carga de climatização, chuveiros, cozinhas e iluminação. Circuitos dedicados e quadros organizados evitam desarmes e aquecimento nos períodos de maior movimento. Em residências, a manutenção preventiva e a proteção contra surtos completam o cuidado.',
      'A equipe atende a cidade a partir de São José dos Campos, com vistoria e proposta. Para hotéis e pousadas, é possível programar o serviço fora da temporada para reduzir o impacto na operação.',
    ],
    destaques: [
      {
        titulo: 'Hotéis e pousadas',
        texto: 'Circuitos para climatização, chuveiros e cozinha, com quadro dimensionado.',
      },
      {
        titulo: 'Comércio e iluminação',
        texto: 'Iluminação LED, setorização e manutenção para manter a operação funcionando.',
      },
      {
        titulo: 'Manutenção fora da temporada',
        texto: 'Agenda programada para não atrapalhar o movimento de hóspedes e clientes.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim São Paulo',
      'Porto Itaguaçu',
      'Vila Nova',
    ],
    servicos: [
      '/servicos/instalacao-eletrica-baixa-tensao',
      '/servicos/manutencao-eletrica',
      '/servicos/iluminacao-e-eficiencia',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem hotéis e pousadas em Aparecida?',
        resposta:
          'Sim. Avaliamos a carga da operação e indicamos os circuitos, proteções e adequações necessárias.',
      },
      {
        pergunta: 'É possível fazer manutenção fora da temporada?',
        resposta:
          'Sim. Recomendamos programar com antecedência para reduzir o impacto no movimento.',
      },
      {
        pergunta: 'Vocês emitem laudo elétrico?',
        resposta:
          'Sim. Realizamos inspeção, medições e relatório com as não conformidades e prioridades.',
      },
    ],
    cta: 'Solicitar atendimento em Aparecida',
  },
];

export const cidadesPorSlug: Record<string, CidadeAtendimento> = Object.fromEntries(
  cidadesAtendimento.map((cidade) => [cidade.slug, cidade])
);
