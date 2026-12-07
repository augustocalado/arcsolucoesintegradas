// Dados de SEO/conteúdo das páginas de serviço (usado também no sitemap)
export const seoPages: Record<string, { 
  title: string, 
  desc: string, 
  h1: string, 
  subtitle: string, 
  keywords: string, 
  schema: string, 
  heroImage?: string, 
  heroPosition?: string, 
  heroSize?: string,
  aboutTitle: string,
  aboutText: string,
  features: string[]
}> = {
  'instalacao-de-cftv-corporativo': {
    title: 'Instalação de CFTV Corporativo | C5S Security',
    desc: 'Projetos e instalação de CFTV para empresas e varejo. Câmeras IP, análise inteligente de vídeo e alta resolução. Empresa especializada com cobertura nacional.',
    h1: 'Instalação de CFTV Corporativo',
    subtitle: 'Tecnologia de ponta em videomonitoramento para proteger os ativos da sua empresa contra perdas e intrusões.',
    keywords: 'instalação de cftv corporativo, empresa de CFTV, CFTV para empresas, segurança eletrônica, monitoramento de vídeo',
    schema: 'Service',
    aboutTitle: 'Infraestrutura de Vídeo de Classe Mundial',
    aboutText: 'Nossa instalação de CFTV vai além de simples câmeras. Projetamos redes Gigabit dedicadas, armazenamento redundante e integração com softwares VMS líderes de mercado para garantir que cada pixel seja capturado com clareza.',
    features: [
      'Câmeras 4K com visão noturna avançada',
      'Cabeamento estruturado em fibra óptica para grandes distâncias',
      'Configuração de servidores de gravação redundantes',
      'Acesso remoto seguro via VPN corporativa',
      'Treinamento operacional para sua equipe de segurança'
    ]
  },
  'manutencao-de-cftv': {
    title: 'Manutenção de CFTV Corporativo | C5S Security',
    desc: 'Manutenção preventiva e corretiva de CFTV para empresas. Garanta o uptime do seu sistema de segurança com nossos SLAs rigorosos e atendimento nacional.',
    h1: 'Manutenção Especializada de CFTV',
    subtitle: 'Não deixe seu sistema parar. Nossos técnicos garantem o funcionamento ininterrupto do seu videomonitoramento.',
    keywords: 'manutenção de cftv, conserto de câmeras, manutenção preventiva cftv, manutenção corretiva cftv, empresa de segurança',
    schema: 'Service',
    aboutTitle: 'Garantia de Disponibilidade 24x7',
    aboutText: 'Sistemas de vídeo em ambientes críticos não podem falhar. Nossa manutenção especializada foca na limpeza técnica, atualização de firmwares e testes de gravação periódicos para evitar pontos cegos na sua segurança.',
    features: [
      'Limpeza técnica de lentes e cúpulas de proteção',
      'Verificação de integridade de HDs e storages',
      'Ajuste de foco e ângulo de visão pós-instalação',
      'Atualização de segurança de softwares e gravadores',
      'Relatórios detalhados de saúde do sistema'
    ]
  },
  'antenas-antifurto': {
    title: 'Antenas Antifurto EAS para Varejo | C5S Security',
    desc: 'Sistemas EAS, Antenas Antifurto AM e RF para lojas e supermercados. Reduza furtos em até 80% com tecnologia de ponta.',
    h1: 'Antenas Antifurto para Prevenção de Perdas',
    subtitle: 'Soluções discretas e eficientes para proteger suas mercadorias sem prejudicar a experiência do cliente.',
    keywords: 'antena antifurto, sistema eas, alarme para roupas, prevenção de perdas no varejo, segurança varejo',
    schema: 'Service',
    heroImage: '/images/banner_farmacia_antenas.jpg',
    aboutTitle: 'Prevenção de Perdas com Alta Tecnologia',
    aboutText: 'As antenas antifurto C5S são projetadas para o varejo moderno. Com tecnologias AM (Acousto-Magnetic) e RF (Radio Frequency), oferecemos a maior taxa de detecção do mercado com design que se integra à arquitetura da sua loja.',
    features: [
      'Detecção de alta precisão com zero alarmes falsos',
      'Design em acrílico premium com iluminação LED configurável',
      'Contagem de fluxo de clientes integrada (opcional)',
      'Sistemas AM para farmácias e perfumarias',
      'Sistemas RF ideais para lojas de vestuário e calçados'
    ]
  },
  'controle-de-acesso': {
    title: 'Sistemas de Controle de Acesso Corporativo | C5S Security',
    desc: 'Instalação de biometria, catracas e controle de acesso facial para empresas. Gerencie o fluxo de pessoas com máxima segurança.',
    h1: 'Controle de Acesso Enterprise',
    subtitle: 'Gestão inteligente de entradas e saídas. Proteja áreas restritas com tecnologia biométrica e facial de alta precisão.',
    keywords: 'controle de acesso, biometria corporativa, catracas de acesso, reconhecimento facial para empresas',
    schema: 'Service',
    heroImage: '/images/catracas_marisa_1777418461276.png',
    heroPosition: 'center 60%',
    heroSize: '110%',
    aboutTitle: 'Gestão Inteligente de Fluxo Humano',
    aboutText: 'Controle quem entra e quem sai com precisão cirúrgica. Nossas soluções integram catracas de alta velocidade, reconhecimento facial com prova de vida e biometria digital para garantir que apenas pessoas autorizadas acessem seu patrimônio.',
    features: [
      'Reconhecimento facial com detecção de máscara e temperatura',
      'Catracas e torniquetes de alto fluxo com design premium',
      'Gestão de visitantes via QR Code e pré-cadastro',
      'Relatórios de acesso em tempo real via dashboard web',
      'Integração total com sistemas de RH e folha de pagamento'
    ]
  },
  'alarmes-empresariais': {
    title: 'Sistemas de Alarmes Empresariais | C5S Security',
    desc: 'Alarmes de intrusão, sensores avançados e monitoramento 24h para proteger o patrimônio da sua empresa. Projetos corporativos sob medida.',
    h1: 'Sistemas de Alarmes Corporativos',
    subtitle: 'Detecção rápida e resposta imediata. Mantenha sua empresa protegida fora do horário comercial.',
    keywords: 'alarmes empresariais, sistema de alarme corporativo, detecção de intrusão, segurança eletrônica',
    schema: 'Service',
    aboutTitle: 'Detecção de Intrusão de Alta Precisão',
    aboutText: 'Nossos sistemas de alarme utilizam sensores de tripla tecnologia (infravermelho, micro-ondas e IA) para eliminar alarmes falsos enquanto garantem a detecção imediata de qualquer tentativa de invasão em perímetros corporativos.',
    features: [
      'Sensores infravermelhos com compensação de temperatura',
      'Barreiras perimetrais invisíveis de longo alcance',
      'Botões de pânico silenciosos para recepções e caixas',
      'Sirenes de alta potência e sinalizadores visuais',
      'Monitoramento 24h com pronta resposta tática'
    ]
  },
  'manutencao-preventiva': {
    title: 'Manutenção Preventiva de Segurança Eletrônica | C5S Security',
    desc: 'Evite falhas no seu sistema de segurança. Contratos de manutenção preventiva para CFTV, alarmes e controle de acesso em todo o Brasil.',
    h1: 'Manutenção Preventiva de Segurança Eletrônica',
    subtitle: 'Previsibilidade e confiabilidade. Cuidamos do seu sistema antes que o problema aconteça.',
    keywords: 'manutenção preventiva segurança eletrônica, contrato de manutenção cftv, manutenção de controle de acesso',
    schema: 'Service',
    aboutTitle: 'Proatividade que Salva Investimentos',
    aboutText: 'Não espere um incidente acontecer para descobrir que uma câmera não estava gravando. Nosso contrato de manutenção preventiva garante visitas técnicas periódicas, check-lists rigorosos e substituição proativa de componentes desgastados.',
    features: [
      'Calendário de visitas técnicas preventivas mensais',
      'Limpeza e calibração de todos os sensores e lentes',
      'Testes de autonomia de baterias e no-breaks',
      'Backup de configurações e histórico de logs',
      'SLA de atendimento prioritário em caso de falhas'
    ]
  },
  'suporte-emergencial': {
    title: 'Suporte Emergencial em Segurança Eletrônica | C5S Security',
    desc: 'Atendimento rápido e suporte técnico de emergência para sistemas de segurança corporativa. SLAs agressivos e técnicos especializados.',
    h1: 'Suporte Emergencial 24/7',
    subtitle: 'Problemas críticos exigem respostas rápidas. Nossa equipe atua com agilidade para restaurar a segurança da sua operação.',
    keywords: 'suporte emergencial cftv, manutenção emergencial de segurança, empresa de segurança corporativa',
    schema: 'Service',
    aboutTitle: 'Resposta Imediata em Situações Críticas',
    aboutText: 'Quando o seu sistema de segurança para, sua empresa fica vulnerável. Nosso suporte emergencial conta com equipes de prontidão e um centro de operações (NOC) que identifica falhas em tempo real, enviando técnicos com as peças necessárias para o reparo imediato.',
    features: [
      'Atendimento telefônico e remoto 24 horas por dia',
      'Deslocamento técnico com SLA de até 4 horas (conforme contrato)',
      'Equipes motorizadas para rápido acesso em centros urbanos',
      'Estoque de backup para substituição imediata (RMA Express)',
      'Diagnóstico avançado para solução definitiva do problema'
    ]
  },
  'seguranca-para-lojas': {
    title: 'Segurança Eletrônica para Lojas de Varejo | C5S Security',
    desc: 'Projetos completos de segurança para lojas. CFTV inteligente, antenas antifurto e monitoramento focados em prevenção de perdas.',
    h1: 'Segurança Inteligente para Lojas',
    subtitle: 'Tecnologia focada em reduzir perdas e aumentar a lucratividade da sua loja.',
    keywords: 'segurança para lojas, prevenção de perdas em lojas, cftv para loja, antena antifurto para loja',
    schema: 'Service',
    aboutTitle: 'Blindando sua Operação de Varejo',
    aboutText: 'Entendemos os desafios do varejo: furtos externos, internos e erros operacionais. Nossas soluções para lojas combinam Antenas EAS de última geração com CFTV de alta resolução posicionado estrategicamente para cobrir cada corredor e PDV.',
    features: [
      'Monitoramento de frentes de caixa para evitar fraudes',
      'Antenas antifurto AM/RF de alta sensibilidade',
      'Câmeras panorâmicas de 360 graus para cobertura total',
      'Integração com sistemas de alarme de intrusão',
      'Análise de comportamento para identificação de suspeitos'
    ]
  },
  'seguranca-para-shopping': {
    title: 'Segurança Eletrônica para Shoppings | C5S Security',
    desc: 'Soluções robustas de controle de acesso, CFTV com IA e monitoramento de grandes áreas para shopping centers e centros comerciais.',
    h1: 'Segurança para Shopping Centers',
    subtitle: 'Gestão de multidões, reconhecimento facial e controle de perímetro para complexos comerciais de grande porte.',
    keywords: 'segurança para shopping, cftv para shopping, segurança eletrônica em shopping',
    schema: 'Service',
    aboutTitle: 'Gestão de Segurança em Grande Escala',
    aboutText: 'Shoppings centers exigem uma infraestrutura complexa que equilibre segurança rigorosa com uma experiência de cliente agradável. Nossos projetos incluem monitoramento de estacionamentos, controle de docas e sistemas de vídeo analítico para gestão de grandes fluxos de pessoas.',
    features: [
      'Reconhecimento facial para identificação de foragidos ou suspeitos',
      'Monitoramento LPR (leitura de placas) em estacionamentos',
      'Botões de pânico sem fio para lojistas integrados ao NOC',
      'Controle de acesso rigoroso para áreas técnicas e administrativas',
      'Câmeras PTZ de longo alcance para monitoramento externo'
    ]
  },
  'seguranca-para-redes-varejistas': {
    title: 'Segurança para Redes Varejistas | C5S Security',
    desc: 'Padronização nacional de CFTV, alarmes e controle de acesso para redes de supermercados, farmácias e grandes varejistas.',
    h1: 'Segurança Padronizada para Redes Varejistas',
    subtitle: 'Gestão centralizada e SLA unificado para todas as filiais da sua rede, em qualquer estado do Brasil.',
    keywords: 'segurança para redes varejistas, segurança corporativa varejo, prevenção de perdas nacional',
    schema: 'Service',
    aboutTitle: 'Padronização Nacional e Gestão Centralizada',
    aboutText: 'Para redes varejistas com centenas de unidades, a padronização é a chave. Oferecemos um único interlocutor, um único SLA e a mesma tecnologia em todas as suas lojas, permitindo que a matriz tenha visão completa da segurança de toda a rede via dashboards unificados.',
    features: [
      'Projetos executivos padronizados para rápida expansão',
      'Gestão centralizada de múltiplos sites via VMS em nuvem',
      'Relatórios gerenciais comparativos de perdas por unidade',
      'SLA unificado em todo o território nacional',
      'Logística reversa e manutenção programada centralizada'
    ]
  },
  'instalacao-eletrica': {
    title: 'Instalação Elétrica Predial e Residencial | ARC Soluções Integradas',
    desc: 'Projetos e execução de instalação elétrica para empresas, residências e consultórios. Quadros de distribuição, aterramento e circuitos dedicados conforme as normas técnicas.',
    h1: 'Instalação Elétrica',
    subtitle: 'Infraestrutura elétrica segura e dimensionada para sustentar seus sistemas de segurança, automação e áudio.',
    keywords: 'instalação elétrica, eletricista predial, instalação elétrica residencial, quadro de distribuição, aterramento',
    schema: 'Service',
    aboutTitle: 'Infraestrutura Elétrica Executada com Padrão Técnico',
    aboutText: 'Toda solução de segurança, automação ou áudio depende de uma base elétrica bem executada. Nossa equipe realiza o levantamento de carga, o dimensionamento de circuitos e a organização do quadro de distribuição, garantindo estabilidade, segurança e conformidade com as normas técnicas vigentes.',
    features: [
      'Levantamento de carga e dimensionamento de circuitos',
      'Montagem e organização de quadros de distribuição',
      'Aterramento e proteção contra surtos (DPS)',
      'Circuitos dedicados para CFTV, automação e áudio',
      'Passagem de infraestrutura e identificação de cabos'
    ]
  },
  'automacao-residencial-e-consultorios': {
    title: 'Automação Residencial e para Consultórios | ARC Soluções Integradas',
    desc: 'Automação de iluminação, climatização, cortinas e cenas para residências e consultórios, integrada à segurança e ao controle de acesso.',
    h1: 'Automação Residencial e para Consultórios',
    subtitle: 'Conforto, praticidade e eficiência energética com tudo integrado em um único controle.',
    keywords: 'automação residencial, automação para consultório, casa inteligente, iluminação inteligente, controle de acesso',
    schema: 'Service',
    aboutTitle: 'Sua Rotina Automatizada de Ponta a Ponta',
    aboutText: 'Projetamos a automação a partir do uso real de cada ambiente. Em residências e consultórios, criamos cenas que ajustam iluminação, climatização e cortinas com um toque — ou automaticamente, conforme horário e presença — sem abrir mão da segurança e da integração com o controle de acesso.',
    features: [
      'Cenas de iluminação por ambiente e por horário',
      'Controle de climatização e cortinas automatizadas',
      'Integração com CFTV, alarmes e controle de acesso',
      'Comando por aplicativo, painel touch ou voz',
      'Projeto sob medida para residências e consultórios'
    ]
  },
  'sonorizacao-ambiente': {
    title: 'Sonorização Ambiente para Lojas, Consultórios e Residências | ARC Soluções Integradas',
    desc: 'Projetos de sonorização ambiente com áudio distribuído, controle por zonas e instalação discreta para lojas, consultórios e residências.',
    h1: 'Sonorização Ambiente',
    subtitle: 'Áudio distribuído de alta fidelidade que valoriza o ambiente e a experiência de quem está nele.',
    keywords: 'sonorização ambiente, áudio ambiente, som para loja, sonorização de consultório, caixas de embutir',
    schema: 'Service',
    aboutTitle: 'Som Uniforme e Discreto em Todos os Ambientes',
    aboutText: 'Um projeto de sonorização bem executado distribui o áudio de forma equilibrada, sem pontos altos ou falhas, com equipamentos e caixas discretas integradas ao acabamento do ambiente. Dimensionamos potência, quantidade e posição de cada caixa para o seu espaço, com controle de volume e seleção de fontes por zona.',
    features: [
      'Projeto acústico com definição de potência e posicionamento',
      'Caixas de embutir ou sobrepor conforme o acabamento',
      'Controle por zonas independentes',
      'Integração com automação e fontes de streaming',
      'Instalação discreta em lojas, consultórios e residências'
    ]
  }
};
