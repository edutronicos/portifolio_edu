import type { ExperienceItem, LocalizedText, SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend-php',
    title: {
      pt: 'Backend PHP e APIs',
      en: 'PHP Backend & APIs',
    },
    items: [
      { name: { pt: 'PHP (Adianti)', en: 'PHP (Adianti)' }, level: 'core' },
      { name: { pt: 'APIs REST', en: 'REST APIs' }, level: 'core' },
      { name: { pt: 'HTML / CSS', en: 'HTML / CSS' }, level: 'core' },
      { name: { pt: 'JavaScript', en: 'JavaScript' }, level: 'practical' },
      { name: { pt: 'Git / GitHub', en: 'Git / GitHub' }, level: 'practical' },
    ],
  },
  {
    id: 'database',
    title: {
      pt: 'Banco de dados',
      en: 'Databases',
    },
    items: [
      {
        name: {
          pt: 'MySQL (modelagem e otimização)',
          en: 'MySQL (modeling & optimization)',
        },
        level: 'core',
      },
      { name: { pt: 'SQL', en: 'SQL' }, level: 'core' },
      { name: { pt: 'SQL Server', en: 'SQL Server' }, level: 'practical' },
      {
        name: {
          pt: 'Integração com sistemas legados',
          en: 'Legacy system integrations',
        },
        level: 'practical',
      },
    ],
  },
  {
    id: 'aws',
    title: {
      pt: 'AWS',
      en: 'AWS',
    },
    items: [
      { name: { pt: 'Amazon EC2', en: 'Amazon EC2' }, level: 'practical' },
      { name: { pt: 'Amazon RDS', en: 'Amazon RDS' }, level: 'practical' },
      { name: { pt: 'Amazon S3', en: 'Amazon S3' }, level: 'practical' },
      {
        name: { pt: 'IAM e Secrets Manager', en: 'IAM & Secrets Manager' },
        level: 'practical',
      },
      {
        name: {
          pt: 'Snapshots e gestão de custos',
          en: 'Snapshots & cost management',
        },
        level: 'practical',
      },
    ],
  },
  {
    id: 'frontend-mobile',
    title: {
      pt: 'Frontend e mobile',
      en: 'Frontend & Mobile',
    },
    items: [
      { name: { pt: 'Vue.js', en: 'Vue.js' }, level: 'practical' },
      {
        name: {
          pt: 'Ionic (aplicativos Android em produção)',
          en: 'Ionic (production Android apps)',
        },
        level: 'practical',
      },
      {
        name: {
          pt: 'Interfaces web responsivas',
          en: 'Responsive web interfaces',
        },
        level: 'core',
      },
    ],
  },
  {
    id: 'analysis-implementation',
    title: {
      pt: 'Análise e implantação',
      en: 'Analysis & Implementation',
    },
    items: [
      {
        name: {
          pt: 'Levantamento de requisitos e regras de negócio',
          en: 'Requirements gathering & business rules',
        },
        level: 'core',
      },
      {
        name: {
          pt: 'Implantação e parametrização de sistemas',
          en: 'System rollout & configuration',
        },
        level: 'core',
      },
      {
        name: {
          pt: 'Homologação e testes de qualidade',
          en: 'Staging validation & QA testing',
        },
        level: 'practical',
      },
      {
        name: {
          pt: 'Documentação técnica e treinamento de usuários',
          en: 'Technical documentation & user training',
        },
        level: 'practical',
      },
    ],
  },
  {
    id: 'complementary',
    title: {
      pt: 'Complementar',
      en: 'Complementary',
    },
    items: [
      { name: { pt: 'AngularJS', en: 'AngularJS' }, level: 'complementary' },
      {
        name: { pt: 'Java (projetos menores)', en: 'Java (smaller projects)' },
        level: 'complementary',
      },
      {
        name: { pt: 'C# (projetos menores)', en: 'C# (smaller projects)' },
        level: 'complementary',
      },
      {
        name: { pt: 'Python básico', en: 'Basic Python' },
        level: 'complementary',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ph-dev',
    company: 'PH Recursos Humanos',
    location: 'Curitiba, PR',
    role: {
      pt: 'Desenvolvedor Full Stack PHP',
      en: 'Full Stack PHP Developer',
    },
    period: {
      pt: 'Julho de 2024 – atual',
      en: 'July 2024 – Present',
    },
    results: [
      {
        pt: 'Plataforma de documentos trabalhistas (holerites, rescisões, contratos e avisos de férias) em PHP/MySQL com Adianti, EC2, RDS, S3 e apps Vue.js/Ionic atendendo 7 empresas, 11.295 usuários cadastrados e 92.232 documentos carregados.',
        en: 'Labor documents platform (payslips, terminations, contracts, vacation notices) built in PHP/MySQL with Adianti, EC2, RDS, S3, and Vue.js/Ionic apps serving 7 companies, 11,295 registered users, and 92,232 uploaded documents.',
      },
      {
        pt: 'Desenvolvimento e sustentação contínua de 7 sistemas internos e 7 aplicativos Android em produção.',
        en: 'Ongoing development and maintenance of 7 internal web systems and 7 production Android apps.',
      },
      {
        pt: 'Substituição de controles em planilhas e processos manuais por sistemas web para controle de patrimônio/equipamentos e gestão autenticada de certificados digitais com alerta de vencimentos.',
        en: 'Replaced manual spreadsheet controls with web systems for asset/equipment tracking and authenticated digital certificate management with expiration tracking.',
      },
      {
        pt: 'Automação de rotinas de backup em servidores, eliminando tarefa manual que consumia grande parte da manhã.',
        en: 'Automated server backup routines, eliminating a daily manual task that previously consumed most of the morning.',
      },
    ],
    responsibilities: [
      {
        pt: 'Levantamento de requisitos com usuários e áreas de negócio, definição de arquitetura, modelagem de banco de dados e documentação de APIs, regras de negócio e fluxos.',
        en: 'Requirements gathering with business users, system architecture, database modeling, and documentation of APIs, business rules, and workflows.',
      },
      {
        pt: 'Integrações com sistemas legados via APIs REST e SQL Server, incluindo projeto de controle de ponto com coleta de documentos via API e reconhecimento facial em dispositivos Android.',
        en: 'Legacy system integrations via REST APIs and SQL Server, including time tracking with API document capture and facial recognition on Android devices.',
      },
      {
        pt: 'Administração de ambientes AWS (EC2, RDS, S3, IAM, Secrets Manager e snapshots), com acompanhamento contínuo de custos e otimização de recursos.',
        en: 'AWS environment administration (EC2, RDS, S3, IAM, Secrets Manager, and snapshots) with continuous cost tracking and resource optimization.',
      },
      {
        pt: 'Avaliação técnica de softwares e fornecedores, apoio à priorização de demandas e orientação a colegas de desenvolvimento e infraestrutura.',
        en: 'Technical evaluation of software and vendors, demand prioritization support, and guidance to development and infrastructure peers.',
      },
    ],
  },
  {
    id: 'raltec',
    company: 'Raltec Tecnologia da Informação',
    location: 'Curitiba, PR',
    role: {
      pt: 'Analista de Implantação de Sistemas',
      en: 'Systems Implementation Analyst',
    },
    period: {
      pt: 'Fevereiro de 2023 – julho de 2024',
      en: 'February 2023 – July 2024',
    },
    results: [
      {
        pt: 'Implantação, instalação e parametrização de sistemas ERP web, Delphi e aplicativos Android diretamente em clientes.',
        en: 'Rolled out, installed, and configured web ERPs, Delphi systems, and Android apps at client sites.',
      },
      {
        pt: 'Análise e correção de bugs em aplicações C# e AngularJS durante a implantação e acompanhamento em produção.',
        en: 'Analyzed and resolved bugs in C# and AngularJS applications during client rollouts and post-launch support.',
      },
    ],
    responsibilities: [
      {
        pt: 'Análise de requisitos e de dados em homologação e produção, execução de testes de qualidade e apoio a processos fiscais (NF-e, NFC-e, devoluções e remessas).',
        en: 'Requirements and data analysis across staging and production, QA testing, and support for fiscal workflows (NF-e, NFC-e, returns, and dispatches).',
      },
    ],
  },
  {
    id: 'ph-ti',
    company: 'PH Recursos Humanos',
    location: 'Curitiba, PR',
    role: {
      pt: 'Técnico de TI',
      en: 'IT Technician',
    },
    period: {
      pt: 'Junho de 2019 – fevereiro de 2023',
      en: 'June 2019 – February 2023',
    },
    compact: true,
    summary: {
      pt: 'Suporte a usuários, infraestrutura de rede, estações de trabalho, acessos, backups e manutenção de hardware e software — base prática dos processos e sistemas que desenvolvo atualmente.',
      en: 'User support, network infrastructure, workstations, access management, backups, and hardware/software maintenance — practical foundation for the business processes and systems I build today.',
    },
  },
  {
    id: 'anterior-suporte',
    company: 'Experiência anterior em suporte técnico e infraestrutura',
    role: {
      pt: 'Suporte técnico e infraestrutura para empresas',
      en: 'Technical support & IT infrastructure for businesses',
    },
    period: {
      pt: '2012 – 2019',
      en: '2012 – 2019',
    },
    compact: true,
    summary: {
      pt: 'Atendimento remoto e presencial para empresas, redes, computadores e impressoras.',
      en: 'Remote and on-site technical support for businesses covering networks, workstations, and printers.',
    },
  },
];

export const EDUCATION = {
  degree: {
    pt: 'Análise e Desenvolvimento de Sistemas',
    en: 'Technologist degree in Systems Analysis and Development',
  },
  institution: {
    pt: 'UniDomBosco — Curitiba, PR',
    en: 'UniDomBosco — Curitiba, Brazil',
  },
  completion: {
    pt: 'Concluído em dezembro de 2025',
    en: 'Completed December 2025',
  },
};

export const COURSES: LocalizedText[] = [
  {
    pt: 'PHP com MySQL — segurança, níveis de acesso e CRUD (Estudonauta)',
    en: 'PHP with MySQL — security, access levels & CRUD (Estudonauta)',
  },
  {
    pt: 'MySQL — 40h (Estudonauta)',
    en: 'MySQL — 40h (Estudonauta)',
  },
  {
    pt: 'JavaScript — 40h (Estudonauta)',
    en: 'JavaScript — 40h (Estudonauta)',
  },
];
