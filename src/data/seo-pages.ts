// Conteúdo e SEO das páginas de serviço.
// As páginas /servicos/[slug] são geradas a partir deste arquivo.

export type ServiceIconKey =
  | 'cable'
  | 'wrench'
  | 'shield'
  | 'panel'
  | 'plug'
  | 'lamp'
  | 'clipboard'
  | 'ruler'
  | 'siren';

export type ServicePage = {
  title: string;
  desc: string;
  h1: string;
  subtitle: string;
  keywords: string;
  schema: string;
  summary: string;
  icon: ServiceIconKey;
  aboutTitle: string;
  aboutText: string;
  features: string[];
  faq: { pergunta: string; resposta: string }[];
};

export const seoPages: Record<string, ServicePage> = {
  'instalacao-eletrica-baixa-tensao': {
    title: 'Instalação Elétrica de Baixa Tensão',
    desc: 'Instalação elétrica predial, comercial e residencial em baixa tensão: circuitos, tomadas, iluminação, quadros e aterramento conforme a NBR 5410.',
    h1: 'Instalação elétrica de baixa tensão',
    subtitle:
      'Projeto e execução de instalações elétricas seguras, dimensionadas e documentadas — do quadro de distribuição ao último ponto.',
    keywords:
      'instalação elétrica baixa tensão, eletricista predial, instalação elétrica comercial, instalação elétrica residencial, NBR 5410',
    schema: 'Service',
    summary:
      'Circuitos, tomadas, iluminação e quadros executados com dimensionamento correto e conformidade com a NBR 5410.',
    icon: 'cable',
    aboutTitle: 'Infraestrutura elétrica executada com critério técnico',
    aboutText:
      'Uma instalação elétrica confiável começa no levantamento de carga e no dimensionamento de condutores, disjuntores e quadros. A partir desse diagnóstico, executamos a instalação com identificação de circuitos, organização da passagem de cabos, conexões torqueadas e testes de funcionamento. Ao final, entregamos o esquema elétrico atualizado e orientamos a equipe sobre a operação segura dos circuitos.',
    features: [
      'Levantamento de carga e dimensionamento de circuitos',
      'Instalação de tomadas, interruptores e pontos de iluminação',
      'Passagem, identificação e organização de cabos',
      'Montagem e adequação de quadros de distribuição',
      'Testes de continuidade, isolamento e funcionamento',
    ],
    faq: [
      {
        pergunta: 'Atendem residências, comércios e empresas?',
        resposta:
          'Sim. Executamos instalações elétricas em residências, apartamentos, lojas, escritórios, clínicas, condomínios e unidades industriais, sempre dentro da faixa de baixa tensão (até 1 kV).',
      },
      {
        pergunta: 'O orçamento inclui material ou só mão de obra?',
        resposta:
          'Trabalhamos das duas formas. Podemos fornecer o material completo com base no projeto ou executar apenas a mão de obra com o material indicado pelo cliente. O escopo fica detalhado na proposta.',
      },
      {
        pergunta: 'A instalação é entregue documentada?',
        resposta:
          'Sim. Entregamos a identificação dos circuitos, o diagrama atualizado quando contratado e o registro dos testes realizados, facilitando futuras manutenções.',
      },
    ],
  },

  'manutencao-eletrica': {
    title: 'Manutenção Elétrica Preventiva e Corretiva',
    desc: 'Manutenção elétrica preventiva e corretiva para empresas, condomínios e residências. Inspeção de quadros, termografia, reparo de circuitos e atendimento ágil.',
    h1: 'Manutenção elétrica preventiva e corretiva',
    subtitle:
      'Rotinas de inspeção e reparo para evitar aquecimento de quadros, quedas de energia e falhas em circuitos críticos.',
    keywords:
      'manutenção elétrica, manutenção preventiva elétrica, manutenção corretiva, eletricista para empresas, termografia elétrica',
    schema: 'Service',
    summary:
      'Inspeção, medição e reparo de quadros e circuitos para reduzir paradas e aumentar a vida útil da instalação.',
    icon: 'wrench',
    aboutTitle: 'Prevenir custa menos do que parar a operação',
    aboutText:
      'Aquecimento em conexões, disjuntores subdimensionados e contatos oxidados raramente aparecem sem aviso. Na manutenção preventiva, medimos corrente, verificamos torque das conexões, inspecionamos quadros e identificamos pontos de risco antes que se transformem em interrupção, princípio de incêndio ou dano a equipamentos. Na manutenção corretiva, diagnosticamos a falha e restabelecemos o circuito com registro do que foi feito.',
    features: [
      'Inspeção visual e medição de corrente nos circuitos',
      'Verificação e reaperto de conexões nos quadros',
      'Termografia para identificar pontos de aquecimento',
      'Diagnóstico e reparo de curtos, quedas e disjuntores desarmando',
      'Relatório técnico com as não conformidades encontradas',
    ],
    faq: [
      {
        pergunta: 'Com que frequência a manutenção preventiva deve ser feita?',
        resposta:
          'Depende do tipo de instalação e da carga. Para comércios e escritórios, o intervalo mais comum é semestral ou anual. Em ambientes com muita carga, calor ou poeira, recomendamos avaliações mais próximas. Definimos o calendário após a primeira inspeção.',
      },
      {
        pergunta: 'Vocês atendem emergências?',
        resposta:
          'Sim, dentro da nossa região de atendimento e conforme disponibilidade da equipe. Para agilizar, envie pelo WhatsApp uma foto do quadro e a descrição do problema.',
      },
      {
        pergunta: 'A manutenção pode ser feita fora do horário comercial?',
        resposta:
          'Sim. Para comércios e clínicas, programamos as intervenções fora do expediente para não interromper o atendimento.',
      },
    ],
  },

  'spda-para-raios': {
    title: 'SPDA e Para-raios conforme NBR 5419',
    desc: 'Projeto, instalação, medição e laudo de SPDA (para-raios) conforme NBR 5419. Proteção contra descargas atmosféricas para empresas, condomínios e residências.',
    h1: 'SPDA — proteção contra descargas atmosféricas',
    subtitle:
      'Captação, descidas, aterramento e DPS integrados em um sistema projetado e medido conforme a NBR 5419.',
    keywords:
      'SPDA, para-raios, proteção contra descargas atmosféricas, NBR 5419, laudo SPDA, aterramento de para-raios, eletricista SPDA',
    schema: 'Service',
    summary:
      'Projeto, instalação, medição e laudo de SPDA conforme NBR 5419, com integração ao aterramento e aos DPS.',
    icon: 'shield',
    aboutTitle: 'Proteção completa, não apenas uma haste no telhado',
    aboutText:
      'Um SPDA eficiente é um sistema: captação, descidas, aterramento e proteção contra surtos trabalhando juntos. Avaliamos o tipo de estrutura, o nível de proteção necessário e as entradas de energia e dados para dimensionar o conjunto. Depois da instalação, medimos a resistência de aterramento e entregamos o laudo com os resultados, permitindo acompanhar a eficiência do sistema ao longo do tempo.',
    features: [
      'Avaliação de risco e definição do nível de proteção',
      'Captação por Franklin, malha ou condutores naturais',
      'Descidas dimensionadas e separadas das instalações',
      'Aterramento dedicado com medição de resistência',
      'DPS para energia e dados e laudo técnico do SPDA',
    ],
    faq: [
      {
        pergunta: 'O laudo de SPDA é obrigatório?',
        resposta:
          'A NBR 5419 estabelece inspeções periódicas do sistema. Além disso, seguradoras, condomínios e órgãos de fiscalização costumam exigir o laudo. A periodicidade depende do nível de proteção e do histórico de descargas na região.',
      },
      {
        pergunta: 'Prédio com para-raios antigo precisa de adequação?',
        resposta:
          'Muitas instalações foram executadas com normas anteriores. Na vistoria verificamos captação, continuidade das descidas, aterramento e DPS. A partir disso indicamos o que pode ser reaproveitado e o que precisa ser corrigido.',
      },
      {
        pergunta: 'Vocês instalam SPDA em residência?',
        resposta:
          'Sim. Casas, sobrados e condomínios fechados também podem receber SPDA, principalmente quando há grande incidência de descargas, estruturas altas ou equipamentos sensíveis.',
      },
    ],
  },

  'quadros-e-qgbt': {
    title: 'Quadros de Distribuição e QGBT',
    desc: 'Montagem, adequação e organização de quadros de distribuição e QGBT. Identificação de circuitos, dimensionamento de disjuntores e DR conforme a NBR 5410.',
    h1: 'Quadros de distribuição e QGBT',
    subtitle:
      'Organização, identificação e proteção dos circuitos em quadros executados para facilitar a operação e a manutenção.',
    keywords:
      'quadro de distribuição, QGBT, montagem de quadro elétrico, disjuntor DR, adequação de quadro elétrico, NBR 5410',
    schema: 'Service',
    summary:
      'Montagem e adequação de quadros com identificação de circuitos, DR, DPS e espaço para manutenção.',
    icon: 'panel',
    aboutTitle: 'Um quadro organizado reduz risco e tempo de manutenção',
    aboutText:
      'O quadro de distribuição é o ponto onde a instalação mostra se foi bem executada. Organizamos barramentos, dimensionamos disjuntores e DR para cada circuito, instalamos DPS e identificamos cada saída. Em quadros existentes, avaliamos aquecimento, emendas, falta de proteção e circuitos sobrecarregados, propondo a adequação necessária sem improvisos.',
    features: [
      'Montagem de quadros de distribuição e QGBT',
      'Adequação de quadros antigos e organização de circuitos',
      'Instalação de disjuntores, DR e DPS',
      'Identificação de circuitos e atualização do diagrama',
      'Verificação de torque, aquecimento e capacidade de carga',
    ],
    faq: [
      {
        pergunta: 'Meu quadro está sem espaço. É preciso trocar?',
        resposta:
          'Nem sempre. Em alguns casos é possível reorganizar circuitos e liberar espaço. Quando a capacidade ou o barramento não atendem, indicamos a substituição com dimensionamento correto para a carga atual e futura.',
      },
      {
        pergunta: 'O DR é obrigatório?',
        resposta:
          'A NBR 5410 exige proteção diferencial residual em determinados circuitos, especialmente em áreas úmidas e tomadas de uso geral. Avaliamos a instalação e indicamos os pontos que precisam de DR.',
      },
      {
        pergunta: 'Vocês montam quadro sob medida?',
        resposta:
          'Sim. Montamos quadros conforme o projeto e a necessidade da instalação, com identificação, proteção e espaço reservado para manutenção.',
      },
    ],
  },

  'aterramento-e-dps': {
    title: 'Aterramento e Proteção contra Surtos (DPS)',
    desc: 'Aterramento elétrico e instalação de DPS para proteger pessoas e equipamentos contra surtos e descargas. Medição de resistência e adequação conforme normas.',
    h1: 'Aterramento e proteção contra surtos',
    subtitle:
      'Caminho seguro para a corrente de falta e barreira contra surtos que danificam equipamentos sensíveis.',
    keywords:
      'aterramento elétrico, DPS, protetor contra surtos, medição de resistência de aterramento, aterramento de quadro, NBR 5410',
    schema: 'Service',
    summary:
      'Aterramento funcional e DPS instalados e medidos para proteger pessoas, quadros e equipamentos eletrônicos.',
    icon: 'plug',
    aboutTitle: 'Aterramento correto protege pessoas e equipamentos',
    aboutText:
      'Aterramento não é apenas uma haste cravada no solo. É preciso medir a resistência, verificar a continuidade do condutor de proteção e garantir que o sistema suporte a corrente de falta. Somado a isso, os DPS protegem quadros e equipamentos contra surtos de origem atmosférica ou de manobra. Executamos a adequação, medimos o resultado e documentamos os valores encontrados.',
    features: [
      'Medição de resistência de aterramento',
      'Instalação e adequação de malha e hastes',
      'Condutor de proteção e equipotencialização',
      'DPS em quadros de distribuição e entradas de dados',
      'Relatório com medições e recomendações',
    ],
    faq: [
      {
        pergunta: 'Como saber se o aterramento está adequado?',
        resposta:
          'Somente com medição. A inspeção visual não confirma a resistência nem a continuidade. Realizamos a medição em campo e comparamos o resultado com os parâmetros aplicáveis ao tipo de instalação.',
      },
      {
        pergunta: 'DPS substitui o para-raios?',
        resposta:
          'Não. O SPDA protege a estrutura contra a descarga direta; o DPS protege os circuitos e equipamentos contra os surtos que entram pela rede. Os dois sistemas são complementares.',
      },
      {
        pergunta: 'Equipamentos queimando com frequência têm relação com aterramento?',
        resposta:
          'Pode ter relação com aterramento, com surtos na rede ou com a qualidade da energia. A investigação começa pela medição do aterramento e pela verificação da proteção existente.',
      },
    ],
  },

  'iluminacao-e-eficiencia': {
    title: 'Iluminação e Eficiência Energética',
    desc: 'Projetos e instalação de iluminação LED para empresas, condomínios e residências, com redução de consumo, setorização e sensores de presença.',
    h1: 'Iluminação e eficiência energética',
    subtitle:
      'Iluminação LED bem dimensionada, com setorização e controle, para reduzir consumo e melhorar o ambiente.',
    keywords:
      'iluminação LED, eficiência energética, projeto de iluminação, iluminação comercial, sensor de presença, redução de consumo elétrico',
    schema: 'Service',
    summary:
      'Iluminação LED, setorização e sensores para reduzir o consumo sem perder conforto e segurança.',
    icon: 'lamp',
    aboutTitle: 'Menos consumo com a mesma qualidade de luz',
    aboutText:
      'Trocar lâmpadas por LED é só o começo. Analisamos o uso de cada ambiente, a distribuição dos pontos e a possibilidade de setorizar circuitos para que a luz seja usada apenas onde e quando é necessária. Em estacionamentos, corredores e áreas comuns, sensores e temporizadores reduzem o desperdício. O resultado aparece na conta de energia e na durabilidade dos componentes.',
    features: [
      'Levantamento dos pontos e análise de consumo',
      'Projeto de iluminação LED por ambiente',
      'Setorização de circuitos e comandos independentes',
      'Sensores de presença e fotocélulas',
      'Adequação de quadros e drivers de alimentação',
    ],
    faq: [
      {
        pergunta: 'A troca para LED reduz quanto na conta?',
        resposta:
          'O percentual varia conforme a instalação, as horas de uso e o tipo de lâmpada existente. Calculamos a estimativa a partir do levantamento de potência e do regime de funcionamento.',
      },
      {
        pergunta: 'Vale a pena setorizar a iluminação?',
        resposta:
          'Em áreas grandes, sim. Permitir acender apenas o setor em uso evita iluminar ambientes vazios e ajuda a controlar o consumo.',
      },
      {
        pergunta: 'Instalam iluminação em fachadas e áreas externas?',
        resposta:
          'Sim, com atenção à proteção contra intempéries, à vedação dos pontos e ao dimensionamento dos circuitos.',
      },
    ],
  },

  'laudos-e-inspecoes': {
    title: 'Laudos e Inspeções Elétricas',
    desc: 'Laudos e inspeções elétricas, termografia e verificação de conformidade com NBR 5410, NBR 5419 e NR-10 para empresas e condomínios.',
    h1: 'Laudos e inspeções elétricas',
    subtitle:
      'Diagnóstico documentado da instalação: não conformidades, riscos e prioridades de correção.',
    keywords:
      'laudo elétrico, inspeção elétrica, termografia elétrica, laudo SPDA, NR-10, conformidade NBR 5410, laudo para condomínio',
    schema: 'Service',
    summary:
      'Inspeção com registro fotográfico, medições e relatório de conformidade para orientar correções e auditorias.',
    icon: 'clipboard',
    aboutTitle: 'O que não é medido não pode ser gerenciado',
    aboutText:
      'O laudo elétrico transforma a inspeção em informação útil para decidir onde investir. Verificamos quadros, proteções, aterramento, condutores e pontos críticos, com registro fotográfico e medições. O relatório aponta as não conformidades, classifica a urgência e sugere as correções. É um documento de apoio para manutenção, seguradoras, condomínios e auditorias.',
    features: [
      'Inspeção de quadros, proteções e circuitos',
      'Termografia de pontos de aquecimento',
      'Verificação de aterramento e DPS',
      'Registro fotográfico e medições em campo',
      'Relatório com não conformidades e prioridades',
    ],
    faq: [
      {
        pergunta: 'O laudo tem validade legal?',
        resposta:
          'É um documento técnico que registra a condição da instalação na data da inspeção. A validade e as exigências específicas variam conforme o uso do imóvel e o órgão que solicita. Podemos emitir o relatório com a identificação do responsável técnico quando contratado.',
      },
      {
        pergunta: 'A termografia encontra problemas escondidos?',
        resposta:
          'A termografia mostra diferenças de temperatura que indicam conexões frouxas, sobrecarga ou componentes em degradação, muitas vezes antes de uma falha visível.',
      },
      {
        pergunta: 'Condomínio precisa de inspeção periódica?',
        resposta:
          'É recomendável. Instalações de uso coletivo têm mais pontos críticos e maior circulação de pessoas. A inspeção periódica ajuda a planejar a manutenção e a cumprir exigências de segurança.',
      },
    ],
  },

  'projetos-eletricos': {
    title: 'Projetos Elétricos e Adequação de Carga',
    desc: 'Projetos elétricos de baixa tensão, memorial descritivo, diagrama unifilar e adequação de carga para reformas, ampliações e novas instalações.',
    h1: 'Projetos elétricos e adequação de carga',
    subtitle:
      'Dimensionamento e documentação para executar a obra com previsibilidade, segurança e capacidade para crescer.',
    keywords:
      'projeto elétrico, projeto de instalação elétrica, adequação de carga, diagrama unifilar, memorial descritivo, reforma elétrica',
    schema: 'Service',
    summary:
      'Projeto e memorial para reformas e ampliações, com dimensionamento de circuitos, quadros e demanda.',
    icon: 'ruler',
    aboutTitle: 'Planejar antes de executar evita retrabalho',
    aboutText:
      'Reformas e ampliações costumam esbarrar em quadros sem reserva, circuitos subdimensionados e falta de previsão para novos equipamentos. O projeto elétrico organiza a demanda, define pontos, circuitos, condutores e proteções, e permite comparar propostas com o mesmo escopo. Também documenta a instalação para futuras manutenções e ampliações.',
    features: [
      'Levantamento de demanda e carga instalada',
      'Definição de pontos, circuitos e proteções',
      'Memorial descritivo e diagrama unifilar',
      'Previsão de reserva para ampliações',
      'Compatibilização com obra, arquitetura e climatização',
    ],
    faq: [
      {
        pergunta: 'Preciso de projeto para uma reforma pequena?',
        resposta:
          'Nem toda reforma exige projeto completo, mas o dimensionamento dos circuitos e a previsão de carga são importantes. Avaliamos o escopo e indicamos o nível de documentação necessário.',
      },
      {
        pergunta: 'O projeto inclui a execução?',
        resposta:
          'Pode incluir. Trabalhamos com projeto e execução no mesmo contrato ou apenas com o projeto, quando o cliente já tem equipe de obra.',
      },
      {
        pergunta: 'O projeto contempla energia solar ou carregador de carro?',
        resposta:
          'Sim, a reserva de carga e a infraestrutura para geração, carregadores e novos equipamentos podem ser previstas no projeto elétrico.',
      },
    ],
  },

  'emergencia-e-plantao': {
    title: 'Emergência Elétrica e Plantão',
    desc: 'Atendimento de emergência elétrica para quedas de energia, curtos, disjuntores desarmando e cheiro de queimado. Diagnóstico e reparo em baixa tensão.',
    h1: 'Emergência elétrica e plantão',
    subtitle:
      'Quando o quadro desarma, falta energia ou aparece cheiro de queimado, a prioridade é diagnosticar e isolar o risco.',
    keywords:
      'emergência elétrica, eletricista emergência, disjuntor desarmando, queda de energia, curto-circuito, plantão elétrico',
    schema: 'Service',
    summary:
      'Diagnóstico e reparo de falhas urgentes: quedas, curtos, aquecimento e disjuntores desarmando.',
    icon: 'siren',
    aboutTitle: 'Resposta rápida com segurança em primeiro lugar',
    aboutText:
      'Emergências elétricas exigem sequência: identificar o risco, desligar o circuito afetado e só então investigar a causa. Nossa equipe atende chamados de curto-circuito, aquecimento de quadros, quedas parciais, disjuntores que não permanecem ligados e cheiro de queimado. O reparo é feito com registro da ocorrência e recomendação para que o problema não volte.',
    features: [
      'Atendimento de curtos e quedas parciais de energia',
      'Diagnóstico de disjuntores desarmando',
      'Verificação de aquecimento e cheiro de queimado',
      'Isolamento do circuito e reparo emergencial',
      'Recomendação técnica para correção definitiva',
    ],
    faq: [
      {
        pergunta: 'O que fazer enquanto o eletricista não chega?',
        resposta:
          'Se houver cheiro de queimado, fumaça ou aquecimento, desligue o disjuntor geral e não rearme antes da avaliação. Evite tocar em partes metálicas e não use água. Em caso de incêndio, acione os bombeiros.',
      },
      {
        pergunta: 'O atendimento é 24 horas?',
        resposta:
          'O plantão funciona conforme disponibilidade da equipe e da região. O horário comercial é de segunda a sexta; para urgências, envie mensagem no WhatsApp com foto e descrição.',
      },
      {
        pergunta: 'Vocês atendem alta tensão?',
        resposta:
          'Não. Atuamos exclusivamente em baixa tensão, até 1 kV. Demandas de média ou alta tensão devem ser tratadas com concessionária ou empresa especializada nessa faixa.',
      },
    ],
  },
};

export type ServiceEntry = ServicePage & { slug: string };

export const serviceList: ServiceEntry[] = Object.entries(seoPages).map(([slug, page]) => ({
  slug,
  ...page,
}));

export function getService(slug: string) {
  return seoPages[slug];
}
