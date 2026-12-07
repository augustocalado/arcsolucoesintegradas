// Dados das páginas regionais de atendimento (SEO local)
// Cada cidade tem conteúdo próprio para evitar páginas duplicadas (doorway pages).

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
  '/servicos/cftv-inteligente': {
    titulo: 'CFTV Inteligente',
    href: '/servicos/cftv-inteligente',
    descricao: 'Câmeras IP, gravação redundante e monitoramento remoto com análise inteligente de vídeo.',
  },
  '/servicos/controle-de-acesso': {
    titulo: 'Controle de Acesso',
    href: '/servicos/controle-de-acesso',
    descricao: 'Biometria, reconhecimento facial, catracas e gestão centralizada de entradas e saídas.',
  },
  '/servicos/antenas-antifurto': {
    titulo: 'Antenas Antifurto (EAS)',
    href: '/servicos/antenas-antifurto',
    descricao: 'Sistemas AM, RF e RFID para reduzir perdas no varejo sem prejudicar a experiência de compra.',
  },
  '/servicos/alarmes-empresariais': {
    titulo: 'Alarmes e Intrusão',
    href: '/servicos/alarmes-empresariais',
    descricao: 'Sensores, botões de pânico e integração com central de monitoramento 24 horas.',
  },
  '/servicos/automacao-residencial-e-consultorios': {
    titulo: 'Automação Residencial e Consultórios',
    href: '/servicos/automacao-residencial-e-consultorios',
    descricao: 'Iluminação, climatização, cortinas e cenas integradas à segurança do ambiente.',
  },
  '/servicos/sonorizacao-ambiente': {
    titulo: 'Sonorização Ambiente',
    href: '/servicos/sonorizacao-ambiente',
    descricao: 'Áudio distribuído por zonas para lojas, consultórios, hotéis e residências.',
  },
  '/servicos/instalacao-eletrica': {
    titulo: 'Instalação Elétrica',
    href: '/servicos/instalacao-eletrica',
    descricao: 'Quadros, aterramento e circuitos dedicados que sustentam CFTV, automação e áudio.',
  },
  '/servicos/manutencao-preventiva': {
    titulo: 'Manutenção Preventiva',
    href: '/servicos/manutencao-preventiva',
    descricao: 'Rotinas de inspeção e SLA para manter seus sistemas de segurança sempre operando.',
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
    title: 'Segurança Eletrônica em São José dos Campos | ARC Soluções Integradas',
    description:
      'Instalação de CFTV, controle de acesso, alarmes e automação em São José dos Campos. Filial própria no Vale do Paraíba, com vistoria técnica e atendimento a empresas, clínicas e residências.',
    h1: 'Segurança Eletrônica em São José dos Campos',
    subtitulo:
      'Filial da ARC no Vale do Paraíba para atender empresas, clínicas, comércios e residências com projeto técnico e suporte local.',
    resumo:
      'Nossa filial em São José dos Campos aproxima a engenharia da ARC do dia a dia das empresas do Vale do Paraíba. Isso significa vistoria mais rápida, instalação com equipe própria e manutenção sem depender de deslocamento da capital.',
    paragrafos: [
      'São José dos Campos concentra um dos maiores polos industriais e tecnológicos do interior paulista, além de um comércio forte no Centro e nos bairros da região sul. Cada perfil de operação exige um projeto diferente: uma indústria precisa de perímetro monitorado e controle de acesso restrito; uma clínica precisa de privacidade e registro de imagens em conformidade com a LGPD; uma loja precisa de prevenção de perdas sem travar o fluxo de clientes.',
      'É exatamente esse diagnóstico que a filial de São José dos Campos faz antes de qualquer orçamento. Avaliamos planta, pontos de câmera, cabeamento disponível e rotina da equipe para dimensionar o sistema certo — sem superdimensionar custo nem deixar pontos cegos.',
    ],
    destaques: [
      {
        titulo: 'Base local, resposta mais rápida',
        texto: 'Equipe e estoque de itens de reposição na região, o que reduz o tempo entre o chamado e o atendimento técnico.',
      },
      {
        titulo: 'Projeto sob medida para o Vale',
        texto: 'Experiência com indústrias, clínicas, escritórios, redes de varejo e condomínios residenciais do município.',
      },
      {
        titulo: 'Integração entre sistemas',
        texto: 'CFTV, alarme, controle de acesso e automação conversando entre si, com um único fornecedor responsável.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Aquarius',
      'Jardim Satélite',
      'Vila Adyana',
      'Jardim Esplanada',
      'Urbanova',
      'Bosque dos Eucaliptos',
      'Jardim Paulista',
      'Jardim Morumbi',
      'Vila Industrial',
      'Parque Industrial',
      'Eugênio de Melo',
      'Alto da Ponte',
      'São Dimas',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/controle-de-acesso',
      '/servicos/alarmes-empresariais',
      '/servicos/automacao-residencial-e-consultorios',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
    ],
    faq: [
      {
        pergunta: 'A ARC tem filial em São José dos Campos?',
        resposta:
          'Sim. A filial de São José dos Campos é a base de atendimento da ARC no Vale do Paraíba, responsável por vistorias, instalação e manutenção na cidade e na região.',
      },
      {
        pergunta: 'Vocês atendem Jacareí, Taubaté e cidades vizinhas?',
        resposta:
          'Sim. A partir da base de São José dos Campos atendemos Jacareí, Taubaté, Caçapava, Pindamonhangaba, Guaratinguetá, Lorena, Aparecida, Monteiro Lobato, Igaratá e demais cidades do Vale do Paraíba.',
      },
      {
        pergunta: 'Fazem manutenção em sistema instalado por outra empresa?',
        resposta:
          'Fazemos. Primeiro realizamos um diagnóstico do que já existe (câmeras, gravador, cabeamento e controle de acesso) e apresentamos um plano de recuperação ou padronização antes de assumir o contrato de manutenção.',
      },
      {
        pergunta: 'Atendem pessoa física e residências?',
        resposta:
          'Sim. Além do atendimento corporativo, instalamos CFTV, alarmes, automação e sonorização em residências e condomínios de São José dos Campos.',
      },
    ],
    cta: 'Fale com a equipe de São José dos Campos',
  },
  {
    slug: 'guarulhos',
    nome: 'Guarulhos',
    uf: 'SP',
    regiao: 'Grande São Paulo',
    base: 'Guarulhos',
    prioridade: 1,
    title: 'Segurança Eletrônica e CFTV em Guarulhos | ARC Soluções Integradas',
    description:
      'CFTV, controle de acesso, alarmes e instalação elétrica em Guarulhos. Matriz da ARC com atendimento a indústrias, comércios, condomínios e região do aeroporto.',
    h1: 'Segurança Eletrônica em Guarulhos',
    subtitulo:
      'Matriz da ARC em Guarulhos, com estrutura técnica para atender empresas, comércios e condomínios em toda a Grande São Paulo.',
    resumo:
      'Guarulhos é a base da matriz da ARC e um dos maiores polos logísticos do país. Atendemos desde o comércio de bairro até galpões, transportadoras e empresas próximas ao aeroporto, com projetos que consideram a rotina de carga e descarga e o fluxo intenso de pessoas.',
    paragrafos: [
      'A proximidade com o aeroporto e com os principais acessos da região metropolitana faz de Guarulhos um endereço estratégico para logística. Isso também aumenta a exigência de segurança: pátios, docas e estacionamentos precisam de cobertura de vídeo que funcione à noite e em condições de iluminação difícil.',
      'Na matriz da ARC, o projeto começa com uma vistoria no local. Definimos posição de câmeras, pontos de acesso controlados, sinalização e integração com alarme, entregando um sistema que a equipe do cliente consegue operar no dia a dia — não apenas uma lista de equipamentos.',
    ],
    destaques: [
      {
        titulo: 'Matriz com estoque e laboratório',
        texto: 'Equipamentos testados antes da instalação e reposição rápida para clientes de Guarulhos e região.',
      },
      {
        titulo: 'Experiência em logística e varejo',
        texto: 'Projetos para docas, centros de distribuição, lojas e redes com múltiplas filiais.',
      },
      {
        titulo: 'Atendimento na Grande SP',
        texto: 'Cobertura também em Arujá, Itaquaquecetuba, Poá, Ferraz de Vasconcelos, Suzano, Mogi das Cruzes e Guararema.',
      },
    ],
    bairros: [
      'Centro',
      'Gopoúva',
      'Vila Augusta',
      'Jardim Maia',
      'Taboão',
      'Cumbica',
      'Pimentas',
      'Bonsucesso',
      'Vila Rio de Janeiro',
      'Jardim São João',
      'Cocaia',
      'Picanço',
      'Tranquilidade',
      'Jardim Presidente Dutra',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/controle-de-acesso',
      '/servicos/antenas-antifurto',
      '/servicos/alarmes-empresariais',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
    ],
    faq: [
      {
        pergunta: 'Qual é o tempo de atendimento em Guarulhos?',
        resposta:
          'Por ser a cidade da matriz, Guarulhos tem o menor tempo de deslocamento da operação. Vistorias costumam ser agendadas em poucos dias úteis e emergências são priorizadas conforme o SLA do contrato.',
      },
      {
        pergunta: 'Atendem empresas na região do aeroporto e Cumbica?',
        resposta:
          'Sim. Atendemos transportadoras, galpões, oficinas e comércios da região de Cumbica, Taboão, Bonsucesso e Vila Rio de Janeiro, incluindo controle de acesso para áreas restritas.',
      },
      {
        pergunta: 'A vistoria técnica é gratuita?',
        resposta:
          'Para projetos corporativos, a primeira visita técnica é gratuita e sem compromisso. Ela gera um diagnóstico com pontos de câmera, infraestrutura necessária e estimativa de investimento.',
      },
      {
        pergunta: 'Instalam CFTV em condomínios?',
        resposta:
          'Sim. Atendemos condomínios residenciais e comerciais com CFTV em áreas comuns, controle de acesso de portaria e integração com a administração do condomínio.',
      },
    ],
    cta: 'Solicite uma vistoria em Guarulhos',
  },
  {
    slug: 'jacarei',
    nome: 'Jacareí',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 2,
    title: 'CFTV e Segurança Eletrônica em Jacareí | ARC Soluções Integradas',
    description:
      'Instalação de CFTV, alarmes, controle de acesso e manutenção em Jacareí. Atendimento a indústrias, galpões e comércio com base em São José dos Campos.',
    h1: 'Segurança Eletrônica em Jacareí',
    subtitulo:
      'Projetos de CFTV, controle de acesso e alarmes para indústrias, galpões e comércios de Jacareí, com atendimento a partir da filial de São José dos Campos.',
    resumo:
      'Jacareí tem forte vocação industrial e logística, com galpões e empresas que precisam monitorar pátios, docas e áreas restritas. A ARC atende a cidade a partir da filial de São José dos Campos, com projeto técnico e equipe de instalação própria.',
    paragrafos: [
      'Em Jacareí, a maior parte dos projetos envolve áreas extensas: um galpão com pátio de manobras exige câmeras com alcance e visão noturna adequados, além de proteção contra poeira e variação de temperatura. Já o comércio de rua precisa de cobertura de caixa, entrada e estoque, com gravação organizada por setor.',
      'O dimensionamento correto evita o erro mais comum nesse tipo de obra: comprar câmeras de alta resolução sem infraestrutura de rede e armazenamento compatível. A ARC projeta o conjunto — cabeamento, switches, gravador e acesso remoto — para que o sistema funcione de forma estável por anos.',
    ],
    destaques: [
      {
        titulo: 'Foco em indústria e logística',
        texto: 'Cobertura de pátios, docas, balanças e áreas restritas com câmeras adequadas ao ambiente externo.',
      },
      {
        titulo: 'Projeto de rede junto com o CFTV',
        texto: 'Cabeamento estruturado e switches PoE dimensionados para não sobrecarregar a rede da empresa.',
      },
      {
        titulo: 'Manutenção programada',
        texto: 'Planos de inspeção periódica para reduzir paradas e manter as gravações auditáveis.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Paraíso',
      'Jardim Califórnia',
      'Vila Zezé',
      'Parque Santo Antônio',
      'Jardim Flórida',
      'Cidade Salvador',
      'Jardim do Marquês',
      'Vila Formosa',
      'Jardim Santa Marina',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/controle-de-acesso',
      '/servicos/alarmes-empresariais',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
      '/servicos/antenas-antifurto',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem indústrias e galpões em Jacareí?',
        resposta:
          'Sim. Esse é o perfil mais comum de projeto na cidade: CFTV para pátios e docas, controle de acesso de portaria e integração com alarmes de perímetro.',
      },
      {
        pergunta: 'Quanto tempo leva para instalar CFTV em um galpão?',
        resposta:
          'Depende da metragem e da infraestrutura existente. Um galpão de porte médio costuma ser executado em poucos dias após a aprovação do projeto e a chegada dos equipamentos.',
      },
      {
        pergunta: 'A equipe sai de São José dos Campos?',
        resposta:
          'Sim, o atendimento é feito pela filial de São José dos Campos, o que mantém o deslocamento curto e o suporte mais ágil do que contratar uma equipe da capital.',
      },
    ],
    cta: 'Solicite um projeto para Jacareí',
  },
  {
    slug: 'taubate',
    nome: 'Taubaté',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 2,
    title: 'Segurança Eletrônica, Automação e Clínicas em Taubaté | ARC',
    description:
      'CFTV, controle de acesso, automação de consultórios e sonorização em Taubaté. Projetos para clínicas, escritórios, comércio e residências, com base em São José dos Campos.',
    h1: 'Segurança Eletrônica em Taubaté',
    subtitulo:
      'Soluções para clínicas, consultórios, escritórios, comércio e residências de Taubaté, com integração entre segurança, automação e áudio.',
    resumo:
      'Taubaté reúne um polo universitário, indústrias e um comércio diversificado. A cidade também concentra muitos consultórios e clínicas, que precisam de um equilíbrio específico entre segurança, privacidade e conforto no atendimento.',
    paragrafos: [
      'Em consultórios e clínicas de Taubaté, o projeto de segurança precisa respeitar a LGPD e a privacidade do paciente. Câmeras em recepção e corredores, por exemplo, exigem posicionamento que não capture salas de atendimento, além de sinalização adequada e controle de quem acessa as gravações.',
      'Para residências e escritórios, a automação entra como diferencial: iluminação por cena, climatização, cortinas e integração com alarme. A ARC projeta esses sistemas em conjunto com a infraestrutura elétrica, evitando retrabalho e obras depois do ambiente pronto.',
    ],
    destaques: [
      {
        titulo: 'Especialidade em clínicas e consultórios',
        texto: 'Projetos que conciliam monitoramento, privacidade do paciente e conformidade com a LGPD.',
      },
      {
        titulo: 'Automação integrada',
        texto: 'Iluminação, climatização e cortinas automatizadas junto com alarme e controle de acesso.',
      },
      {
        titulo: 'Sonorização ambiente',
        texto: 'Áudio discreto para recepções, consultórios, lojas e residências, com controle por ambiente.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim das Nações',
      'Vila São José',
      'Independência',
      'Jardim Eulália',
      'Parque Aeroporto',
      'Vila Costa',
      'Jardim América',
      'Chácara Flórida',
      'Jardim Russi',
    ],
    servicos: [
      '/servicos/automacao-residencial-e-consultorios',
      '/servicos/cftv-inteligente',
      '/servicos/controle-de-acesso',
      '/servicos/sonorizacao-ambiente',
      '/servicos/alarmes-empresariais',
      '/servicos/instalacao-eletrica',
    ],
    faq: [
      {
        pergunta: 'Vocês fazem automação de consultórios em Taubaté?',
        resposta:
          'Sim. Automatizamos iluminação, climatização, cortinas e cenas de atendimento, integrando com controle de acesso e alarme quando necessário.',
      },
      {
        pergunta: 'Como funciona o CFTV em clínicas e consultórios?',
        resposta:
          'O projeto posiciona câmeras apenas em áreas comuns (recepção, corredores, estacionamento), com sinalização e controle de acesso às gravações, respeitando a privacidade do paciente.',
      },
      {
        pergunta: 'Instalam sonorização ambiente em lojas e residências?',
        resposta:
          'Sim. Projetamos áudio distribuído por zonas, com caixas embutidas ou de sobrepor conforme o acabamento do ambiente.',
      },
    ],
    cta: 'Fale com a equipe sobre Taubaté',
  },
  {
    slug: 'cacapava',
    nome: 'Caçapava',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 2,
    title: 'CFTV e Segurança Eletrônica em Caçapava | ARC Soluções Integradas',
    description:
      'Instalação de CFTV, alarmes, controle de acesso e manutenção em Caçapava. Atendimento a indústrias, comércio e condomínios com base em São José dos Campos.',
    h1: 'Segurança Eletrônica em Caçapava',
    subtitulo:
      'Projetos de CFTV, controle de acesso e alarmes para indústrias, comércios e condomínios de Caçapava, com atendimento pela filial de São José dos Campos.',
    resumo:
      'Caçapava fica entre São José dos Campos e Taubaté, com forte presença industrial e um comércio que atende também as cidades vizinhas. A ARC atende o município a partir da filial de São José dos Campos, o que encurta o deslocamento para vistoria e manutenção.',
    paragrafos: [
      'O perfil industrial de Caçapava exige sistemas pensados para ambientes amplos: pátios, docas, almoxarifados e áreas restritas, muitas vezes com iluminação irregular à noite. Nesses casos, a escolha da câmera e o posicionamento dos pontos pesam mais no resultado do que a quantidade de equipamentos.',
      'No comércio e nos condomínios da cidade, o foco muda: controle de acesso de portaria, monitoramento de caixa e entrada, e integração com alarme. A ARC faz a vistoria, define o escopo por escrito e executa com equipe própria, mantendo o mesmo responsável técnico da instalação à manutenção.',
    ],
    destaques: [
      {
        titulo: 'Atendimento regional próximo',
        texto: 'Base em São José dos Campos, com deslocamento curto para Caçapava e cidades vizinhas do Vale.',
      },
      {
        titulo: 'Experiência industrial',
        texto: 'Cobertura de pátios, docas e áreas restritas com equipamentos adequados ao ambiente externo.',
      },
      {
        titulo: 'Manutenção com histórico',
        texto: 'Cada chamado registrado, com relatório do que foi verificado e do que foi substituído.',
      },
    ],
    bairros: [
      'Centro',
      'Vila Menino Jesus',
      'Jardim Rafael',
      'Vila Paraíso',
      'Jardim Caçapava',
      'Bairro do Padre',
      'Vila Santa Luzia',
      'Residencial Aldeia',
      'Parque Residencial Maria Elmira',
      'Jardim São José',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/controle-de-acesso',
      '/servicos/alarmes-empresariais',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
      '/servicos/automacao-residencial-e-consultorios',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem Caçapava a partir de qual base?',
        resposta:
          'O atendimento é feito pela filial de São José dos Campos, que fica a poucos quilômetros de Caçapava pela Rodovia Presidente Dutra.',
      },
      {
        pergunta: 'Atendem indústrias e galpões em Caçapava?',
        resposta:
          'Sim. Projetos de CFTV para pátios e docas, controle de acesso de portaria e alarme de perímetro são os pedidos mais comuns no município.',
      },
      {
        pergunta: 'Fazem manutenção de CFTV já instalado?',
        resposta:
          'Sim. Avaliamos o sistema existente, apontamos o que pode ser aproveitado e apresentamos proposta de manutenção ou de atualização dos equipamentos.',
      },
      {
        pergunta: 'Atendem condomínios e residências?',
        resposta:
          'Sim. Instalamos CFTV em áreas comuns, controle de acesso de portaria e alarmes em casas e apartamentos de Caçapava.',
      },
    ],
    cta: 'Solicite um orçamento em Caçapava',
  },
  {
    slug: 'guaratingueta',
    nome: 'Guaratinguetá',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 3,
    title: 'CFTV e Segurança Eletrônica em Guaratinguetá | ARC',
    description:
      'Instalação de CFTV, controle de acesso, alarmes e manutenção em Guaratinguetá. Atendimento a empresas, comércio, escolas e residências, com base em São José dos Campos.',
    h1: 'Segurança Eletrônica em Guaratinguetá',
    subtitulo:
      'Projetos de CFTV, controle de acesso e alarmes para empresas, comércio e residências de Guaratinguetá, com atendimento pela filial de São José dos Campos.',
    resumo:
      'Guaratinguetá combina indústria, educação e turismo, por estar próxima de Aparecida e abrigar instituições de ensino e unidades militares. Esse mix pede projetos de segurança diferentes entre si — do controle de acesso em instituições ao CFTV de lojas e restaurantes.',
    paragrafos: [
      'Em instituições de ensino e empresas, o controle de acesso costuma ser a prioridade: saber quem entra, em qual horário e em quais áreas. Já no comércio e nos restaurantes, o foco fica na prevenção de perdas e no registro de imagens de caixa e entrada, com consulta simples pela equipe.',
      'A ARC atende Guaratinguetá a partir da filial de São José dos Campos. Antes de orçar, avaliamos a infraestrutura existente e o padrão de uso do imóvel, para indicar o sistema que resolve o problema sem gerar custo desnecessário.',
    ],
    destaques: [
      {
        titulo: 'Cobertura no Vale do Paraíba',
        texto: 'Atendimento pela filial de São José dos Campos, com agenda de vistoria e manutenção na região.',
      },
      {
        titulo: 'Controle de acesso institucional',
        texto: 'Experiência com escolas, empresas e áreas restritas que exigem registro de entrada e saída.',
      },
      {
        titulo: 'Projeto e execução no mesmo time',
        texto: 'O responsável técnico do projeto acompanha a instalação e o pós-venda.',
      },
    ],
    bairros: [
      'Centro',
      'Campo do Galvão',
      'Jardim do Vale',
      'Vila Paraíba',
      'Jardim Riveira',
      'Parque Santa Marta',
      'Vila Santa Rita',
      'Jardim Esperança',
      'Bela Vista',
      'Jardim Guará',
      'Vila Áurea',
      'Jardim Bérico',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/controle-de-acesso',
      '/servicos/alarmes-empresariais',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
      '/servicos/sonorizacao-ambiente',
    ],
    faq: [
      {
        pergunta: 'A ARC atende Guaratinguetá?',
        resposta:
          'Sim. Guaratinguetá é atendida pela filial de São José dos Campos, que cobre o Vale do Paraíba até a região de Aparecida e Lorena.',
      },
      {
        pergunta: 'Vocês fazem controle de acesso para escolas?',
        resposta:
          'Sim. Projetamos controle de acesso de portaria, catracas e registro de visitantes, com integração ao CFTV quando necessário.',
      },
      {
        pergunta: 'Atendem comércio e restaurantes?',
        resposta:
          'Sim, com CFTV de caixa e entrada, alarme e sonorização ambiente para salões e áreas externas.',
      },
      {
        pergunta: 'Qual o prazo para uma vistoria?',
        resposta:
          'A vistoria é agendada conforme a agenda da filial de São José dos Campos, normalmente em poucos dias úteis após o contato.',
      },
    ],
    cta: 'Solicite um orçamento em Guaratinguetá',
  },
  {
    slug: 'guararema',
    nome: 'Guararema',
    uf: 'SP',
    regiao: 'Alto Tietê',
    base: 'Guarulhos',
    prioridade: 2,
    title: 'CFTV e Alarmes em Guararema | ARC Soluções Integradas',
    description:
      'Instalação de CFTV, alarmes e controle de acesso em Guararema para comércios, pousadas, sítios e residências. Atendimento pela matriz de Guarulhos.',
    h1: 'Segurança Eletrônica em Guararema',
    subtitulo:
      'Projetos de CFTV, alarme e controle de acesso para o comércio do Centro, pousadas, sítios e residências de Guararema.',
    resumo:
      'Guararema combina turismo, comércio local e propriedades rurais. Isso pede soluções diferentes das de uma capital: câmeras com alcance para áreas externas, alarmes com sensores de perímetro e instalações discretas que preservem a estética do imóvel.',
    paragrafos: [
      'Pousadas e restaurantes da cidade recebem público em horários variados e precisam de monitoramento de acessos, estacionamento e áreas comuns, sem transformar o ambiente em um local "vigiado". Já sítios e chácaras demandam sensores de perímetro, iluminação e câmeras que funcionem bem à noite e em áreas sem energia estável.',
      'A ARC atende Guararema a partir da matriz de Guarulhos. O projeto é dimensionado de acordo com a distância entre os pontos e a disponibilidade de rede, priorizando equipamentos com boa relação entre alcance, consumo e durabilidade.',
    ],
    destaques: [
      {
        titulo: 'Projetos para pousadas e comércio',
        texto: 'Monitoramento de acessos e áreas comuns com instalação discreta e integrada à arquitetura.',
      },
      {
        titulo: 'Áreas externas e sítios',
        texto: 'Câmeras com visão noturna, sensores de perímetro e solução para locais com pouca infraestrutura.',
      },
      {
        titulo: 'Suporte na região',
        texto: 'Atendimento pela matriz de Guarulhos, com agenda de manutenção programada.',
      },
    ],
    bairros: ['Centro', 'Nogueira', 'Ipiranga', 'Itapema', 'Lambari', 'São Lourenço', 'Paraíba', 'Luís Carlos'],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/alarmes-empresariais',
      '/servicos/controle-de-acesso',
      '/servicos/sonorizacao-ambiente',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem sítios e chácaras em Guararema?',
        resposta:
          'Sim. Projetamos CFTV e alarme para áreas externas, com sensores de perímetro e câmeras adequadas à baixa luminosidade.',
      },
      {
        pergunta: 'Atendem o comércio do Centro e dos distritos?',
        resposta:
          'Sim, incluindo o Centro e distritos como Luís Carlos, com projeto e instalação pela equipe da ARC.',
      },
      {
        pergunta: 'Fazem projetos pequenos, como uma loja ou residência?',
        resposta:
          'Sim. O dimensionamento é feito pelo número de pontos e área, sem exigir um contrato corporativo de grande porte.',
      },
    ],
    cta: 'Solicite um orçamento em Guararema',
  },
  {
    slug: 'santa-isabel',
    nome: 'Santa Isabel',
    uf: 'SP',
    regiao: 'Alto Tietê',
    base: 'Guarulhos',
    prioridade: 3,
    title: 'CFTV, Alarmes e Segurança em Santa Isabel | ARC Soluções Integradas',
    description:
      'Instalação de CFTV, alarmes e controle de acesso em Santa Isabel para comércios, indústrias, sítios e residências. Atendimento pela matriz de Guarulhos.',
    h1: 'Segurança Eletrônica em Santa Isabel',
    subtitulo:
      'Soluções de CFTV, alarme e controle de acesso para o comércio, indústrias e propriedades rurais de Santa Isabel.',
    resumo:
      'Santa Isabel tem um perfil misto: comércio no Centro, indústrias e propriedades rurais espalhadas pelo município. A ARC atende a cidade a partir de Guarulhos, ajustando o projeto ao tipo de imóvel e à distância entre os pontos de monitoramento.',
    paragrafos: [
      'Em propriedades rurais e sítios, o desafio é cobrir grandes distâncias com poucos pontos de energia e internet instável. Nesses casos, a solução costuma combinar câmeras com transmissão sem fio, gravadores locais e alarme com sensores de perímetro, garantindo registro mesmo quando a conexão falha.',
      'No comércio e nas pequenas indústrias do município, o foco é prevenção de perdas e controle de acesso a estoques e áreas restritas. A ARC realiza a vistoria, define os pontos e entrega o sistema já configurado para a rotina da equipe.',
    ],
    destaques: [
      {
        titulo: 'Propriedades rurais e sítios',
        texto: 'Projetos para áreas extensas, com transmissão local e alarme de perímetro.',
      },
      {
        titulo: 'Comércio e pequenas indústrias',
        texto: 'CFTV de caixa, estoque e acesso, com gravação organizada e consulta simples.',
      },
      {
        titulo: 'Atendimento pela matriz',
        texto: 'Agenda de instalação e manutenção coordenada a partir de Guarulhos.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Monte Serrat',
      'Vila Nova',
      'Jardim Alvorada',
      'Bela Vista',
      'Parque Santa Clara',
      'Vila Santo Antônio',
      'Jardim Eldorado',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/alarmes-empresariais',
      '/servicos/controle-de-acesso',
      '/servicos/instalacao-eletrica',
      '/servicos/manutencao-preventiva',
      '/servicos/antenas-antifurto',
    ],
    faq: [
      {
        pergunta: 'Vocês instalam CFTV em sítios e áreas rurais?',
        resposta:
          'Sim. Projetamos soluções com câmeras de longo alcance, transmissão sem fio e alarme de perímetro para propriedades com pouca infraestrutura.',
      },
      {
        pergunta: 'Qual o prazo para atendimento em Santa Isabel?',
        resposta:
          'O agendamento é feito conforme a agenda da equipe da matriz de Guarulhos. Vistorias normalmente são programadas em poucos dias úteis.',
      },
      {
        pergunta: 'Fazem manutenção de alarmes já instalados?',
        resposta:
          'Sim, realizamos diagnóstico do sistema existente e proposta de manutenção ou substituição dos equipamentos com defeito.',
      },
    ],
    cta: 'Fale com a equipe sobre Santa Isabel',
  },
  {
    slug: 'aparecida',
    nome: 'Aparecida',
    uf: 'SP',
    regiao: 'Vale do Paraíba',
    base: 'São José dos Campos',
    prioridade: 3,
    title: 'Segurança Eletrônica e Sonorização em Aparecida | ARC',
    description:
      'CFTV, controle de acesso e sonorização ambiente em Aparecida para lojas, hotéis, restaurantes e comércios do turismo religioso. Base em São José dos Campos.',
    h1: 'Segurança Eletrônica em Aparecida',
    subtitulo:
      'Projetos de CFTV, controle de acesso e áudio ambiente para o comércio, hotéis e restaurantes de Aparecida.',
    resumo:
      'Aparecida recebe fluxo intenso de visitantes ao longo de todo o ano, especialmente em datas religiosas. Para lojas, hotéis e restaurantes, isso significa picos de público que exigem monitoramento eficiente e som ambiente bem distribuído.',
    paragrafos: [
      'No comércio próximo ao Santuário, o CFTV precisa cobrir caixa, entrada e estoque com gravação que permita consulta rápida em caso de divergência. Já hotéis e restaurantes se beneficiam de sonorização ambiente por zonas, com volume e programação diferentes para recepção, salão e áreas externas.',
      'A ARC atende Aparecida a partir da filial de São José dos Campos, com projeto técnico e equipe própria. O dimensionamento considera o movimento nos períodos de maior fluxo, para que o sistema não fique sobrecarregado nas datas de pico.',
    ],
    destaques: [
      {
        titulo: 'Comércio e turismo',
        texto: 'Monitoramento pensado para lojas com grande circulação e picos sazonais de público.',
      },
      {
        titulo: 'Sonorização para hotéis e restaurantes',
        texto: 'Áudio distribuído por zonas, com controle independente de volume e fonte.',
      },
      {
        titulo: 'Base no Vale do Paraíba',
        texto: 'Atendimento pela filial de São José dos Campos, com suporte na região.',
      },
    ],
    bairros: [
      'Centro',
      'Jardim Rutinga',
      'Santa Rita',
      'Ponte Alta',
      'Jardim Boa Vista',
      'Vila Mariana',
      'Itaguaçu',
      'Jardim Aparecida',
    ],
    servicos: [
      '/servicos/cftv-inteligente',
      '/servicos/antenas-antifurto',
      '/servicos/controle-de-acesso',
      '/servicos/sonorizacao-ambiente',
      '/servicos/alarmes-empresariais',
      '/servicos/instalacao-eletrica',
    ],
    faq: [
      {
        pergunta: 'Vocês atendem lojas e hotéis em Aparecida?',
        resposta:
          'Sim. Atendemos o comércio do Centro e região do Santuário, além de hotéis, pousadas e restaurantes, com CFTV, controle de acesso e sonorização.',
      },
      {
        pergunta: 'Instalam sonorização ambiente em restaurantes?',
        resposta:
          'Sim, com projeto de caixas e potência por ambiente, controle de volume por zona e integração com fontes de música.',
      },
      {
        pergunta: 'O suporte é feito da filial de São José dos Campos?',
        resposta:
          'Sim. Aparecida é atendida pela filial de São José dos Campos, o que mantém o deslocamento curto para vistorias e manutenção.',
      },
    ],
    cta: 'Solicite um orçamento em Aparecida',
  },
];

export const cidadesPorSlug = Object.fromEntries(
  cidadesAtendimento.map((cidade) => [cidade.slug, cidade]),
) as Record<string, CidadeAtendimento>;
