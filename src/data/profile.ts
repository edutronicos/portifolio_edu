import type {
  CloudPillar,
  ExperienceItem,
  LocalizedText,
  SkillGroup,
} from '../types/portfolio';

export const CLOUD_PILLARS: CloudPillar[] = [
  {
    id: 'aws',
    name: 'Amazon Web Services (AWS)',
    regionOrSpec: 'EC2 · RDS · S3 · IAM · Secrets Manager · Amplify',
    tagline: {
      pt: 'Arquitetura, migração e sustentação de sistemas corporativos em produção na AWS com acompanhamento ativo de custos.',
      en: 'Architecture, migration, and production operations for enterprise systems on AWS with continuous FinOps cost tracking.',
    },
    overview: {
      pt: 'Desacoplamento de aplicações PHP/Docker em instâncias EC2, bancos gerenciados em RDS MySQL e armazenamento durável de documentos trabalhistas e onboarding no S3 via SDK oficial — substituindo discos efêmeros e aplicando rotação de credenciais e snapshots.',
      en: 'Decoupling PHP/Docker workloads onto EC2 instances, managed RDS MySQL databases, and durable S3 object storage via official SDKs — replacing ephemeral local disks while enforcing credential rotation and automated snapshots.',
    },
    finopsHighlight: {
      pt: 'Acompanhamento mensal de faturamento AWS, dimensionamento de instâncias e avaliação contínua de alternativas para reduzir despesas sem comprometer SLA.',
      en: 'Monthly AWS billing governance, right-sizing compute/database resources, and ongoing architecture tuning to reduce cloud spend without sacrificing reliability.',
    },
    topologyNodes: [
      { label: 'GitHub Actions', sublabel: { pt: 'CI/CD Automatizado', en: 'Automated CI/CD' } },
      { label: 'AWS EC2 + Docker', sublabel: { pt: 'APIs & Portais Web', en: 'APIs & Web Portals' } },
      { label: 'AWS RDS (MySQL)', sublabel: { pt: 'Banco Gerenciado', en: 'Managed Database' } },
      { label: 'AWS S3 + IAM', sublabel: { pt: 'Holerites & Onboarding', en: 'Payslips & Onboarding' } },
    ],
    services: [
      {
        name: 'Amazon EC2 & Amplify',
        role: { pt: 'Computação e Deploy', en: 'Compute & Hosting' },
        detail: {
          pt: 'Hospedagem de aplicações PHP/Docker (estratégia Lift & Shift com Docker Compose) e publicação de frontends em homologação e produção.',
          en: 'Hosting PHP/Docker applications via Docker Compose and publishing web frontends across staging and production.',
        },
      },
      {
        name: 'Amazon RDS & Snapshots',
        role: { pt: 'Dados Gerenciados', en: 'Managed Databases' },
        detail: {
          pt: 'Migração de bancos MySQL locais para RDS gerenciado com Security Groups restritos e políticas de snapshots.',
          en: 'Migrating local MySQL workloads to managed RDS with strict Security Groups and snapshot retention policies.',
        },
      },
      {
        name: 'Amazon S3 (aws-sdk-php)',
        role: { pt: 'Storage Durável', en: 'Object Storage' },
        detail: {
          pt: 'Armazenamento seguro de holerites, documentos admissionais e anexos de candidatos com controle de integridade.',
          en: 'Secure object storage for employee payslips, onboarding files, and candidate attachments with integrity checks.',
        },
      },
      {
        name: 'IAM & Secrets Manager',
        role: { pt: 'Segurança & Governança', en: 'Security & Governance' },
        detail: {
          pt: 'Princípio de menor privilégio, gestão de chaves de acesso, rotação periódica de credenciais e pipelines CI/CD.',
          en: 'Least-privilege IAM policies, secret management, credential rotation routines, and automated CI/CD access.',
        },
      },
    ],
  },
  {
    id: 'oci',
    name: 'Oracle Cloud Infrastructure (OCI)',
    regionOrSpec: 'sa-saopaulo-1 · VM.Standard.A1.Flex ARM · 4 vCPUs · 12 GB RAM',
    tagline: {
      pt: 'Consolidação estratégica de sistemas internos em VPS ARM na região de São Paulo com hardening completo e foco em FinOps.',
      en: 'Strategic workload consolidation on São Paulo ARM VPS instances with full network hardening and FinOps efficiency.',
    },
    overview: {
      pt: 'Provisionamento e operação de servidores Ubuntu 24.04 LTS em arquitetura ARM (2 OCPUs / 4 vCPUs, 12 GB RAM, 200 GB storage) como host Docker de alta eficiência para sistemas internos corporativos, eliminando gastos fixos desnecessários.',
      en: 'Provisioning and operating Ubuntu 24.04 LTS ARM servers (2 OCPUs / 4 vCPUs, 12 GB RAM, 200 GB storage) as a cost-optimized Docker host for internal business systems, cutting recurring third-party SaaS bills.',
    },
    finopsHighlight: {
      pt: 'Uso inteligente de infraestrutura ARM na OCI combinado à AWS permite manter cargas críticas com custo mensal drasticamente menor.',
      en: 'Combining Oracle Cloud ARM compute with AWS managed services dramatically lowers monthly infrastructure costs for internal tools.',
    },
    topologyNodes: [
      { label: 'VCN & Security Lists', sublabel: { pt: 'Perímetro de Rede', en: 'Network Perimeter' } },
      { label: 'iptables + SSH Keys', sublabel: { pt: 'Hardening Linux', en: 'Linux Hardening' } },
      { label: 'Apache2 + Certbot', sublabel: { pt: 'Reverse Proxy & TLS', en: 'Reverse Proxy & TLS' } },
      { label: 'ARM Docker Host', sublabel: { pt: 'Sistemas Internos', en: 'Internal Systems' } },
    ],
    services: [
      {
        name: 'VM.Standard.A1.Flex (ARM)',
        role: { pt: 'Compute Otimizado', en: 'Cost-Optimized Compute' },
        detail: {
          pt: 'Instância Ubuntu 24.04 LTS dimensionada com 4 vCPUs, 12 GB RAM e 200 GB de volume em sa-saopaulo-1.',
          en: 'Ubuntu 24.04 LTS instance configured with 4 vCPUs, 12 GB RAM, and 200 GB storage in sa-saopaulo-1.',
        },
      },
      {
        name: 'VCN, Subnets & iptables',
        role: { pt: 'Rede e Firewall', en: 'Networking & Firewall' },
        detail: {
          pt: 'Configuração de listas de segurança, regras customizadas de firewall e acesso SSH exclusivo via chaves criptográficas.',
          en: 'Custom Security Lists, host-level iptables rules, and key-only hardened SSH administration.',
        },
      },
      {
        name: 'Apache2 & Let’s Encrypt',
        role: { pt: 'Web Server & SSL', en: 'Web Server & SSL' },
        detail: {
          pt: 'Proxy reverso por domínio com emissão e renovação automática de certificados TLS via Certbot.',
          en: 'Domain-based reverse proxying with automated TLS certificate issuance and renewal via Certbot.',
        },
      },
      {
        name: 'Self-Hosting Estratégico',
        role: { pt: 'Redução de SaaS', en: 'SaaS Cost Reduction' },
        detail: {
          pt: 'Consolidação de portais internos e utilitários corporativos em containers próprios sem cobrança por transação.',
          en: 'Consolidating internal portals and corporate utilities on owned containers without per-seat or per-transaction fees.',
        },
      },
    ],
  },
  {
    id: 'docker',
    name: 'Docker, Redes & Infraestrutura Corporativa',
    regionOrSpec: 'Docker Compose · Nginx · Linux · Windows Server · Tailscale · OpenSSL',
    tagline: {
      pt: 'Padronização de ambientes multi-container integrada à realidade da rede corporativa, servidores físicos, Active Directory e segurança.',
      en: 'Multi-container standardization bridged directly with corporate networks, physical servers, Active Directory, and perimeter security.',
    },
    overview: {
      pt: 'Domínio completo da camada operacional: pilhas Docker Compose com até 8 serviços (PHP-FPM, Nginx, MySQL 8.4, Redis 7, Workers, Schedulers), montagem de compartilhamentos SMB/CIFS, VPN mesh Tailscale, firewall corporativo e automação de backups.',
      en: 'End-to-end operational fluency spanning 8-service Docker Compose stacks (PHP-FPM, Nginx, MySQL 8.4, Redis 7, Workers, Schedulers), SMB/CIFS corporate mounts, Tailscale mesh VPN, firewall deployment, and backup automation.',
    },
    finopsHighlight: {
      pt: 'Automação de backups em servidor eliminou horas diárias de trabalho manual; implantação de firewall de terceiro elevou a postura de segurança corporativa.',
      en: 'Server backup automation eliminated hours of daily manual work while third-party firewall deployment strengthened corporate security.',
    },
    topologyNodes: [
      { label: 'Docker Compose', sublabel: { pt: 'PHP · Nginx · Redis', en: 'PHP · Nginx · Redis' } },
      { label: 'Scheduler & Queues', sublabel: { pt: 'Rotinas Periódicas', en: 'Scheduled Jobs' } },
      { label: 'Tailscale + Firewall', sublabel: { pt: 'VPN Mesh & Borda', en: 'Mesh VPN & Edge' } },
      { label: 'AD · SMB/CIFS · SSL', sublabel: { pt: 'Rede Corporativa', en: 'Corporate Network' } },
    ],
    services: [
      {
        name: 'Docker & Docker Compose',
        role: { pt: 'Padronização Multi-Serviço', en: 'Multi-Service Stacks' },
        detail: {
          pt: 'Ambientes reprodutíveis com PHP-FPM/Apache, Nginx, MySQL 8.0/8.4, Redis 7, Queue Workers, Schedulers e MailHog.',
          en: 'Reproducible stacks combining PHP-FPM/Apache, Nginx, MySQL 8.0/8.4, Redis 7, Queue Workers, Schedulers, and MailHog.',
        },
      },
      {
        name: 'Integração SMB/CIFS & AD',
        role: { pt: 'Ponte Local-Nuvem', en: 'On-Prem Integration' },
        detail: {
          pt: 'Montagem nativa de pastas corporativas em containers, Windows Server (Active Directory, GPO, WinRM, PowerShell) e Linux.',
          en: 'Native corporate file-share mounts inside containers alongside Windows Server (Active Directory, GPO, WinRM, PowerShell) and Ubuntu Linux.',
        },
      },
      {
        name: 'Tailscale, OpenSSL & Firewall',
        role: { pt: 'Segurança de Rede', en: 'Network Security' },
        detail: {
          pt: 'Planejamento CIDR/sub-redes, VPN mesh Tailscale, manipulação de certificados PFX/PEM via OpenSSL e firewall corporativo.',
          en: 'CIDR/subnet planning, Tailscale mesh VPN, OpenSSL PFX/PEM certificate workflows, and corporate firewall implementation.',
        },
      },
      {
        name: 'Automação & Governança TI',
        role: { pt: 'Sustentação & Compras', en: 'Ops & Vendor Strategy' },
        detail: {
          pt: 'Automação de backups em servidores, avaliação técnica/financeira de fornecedores e gestão de licenças Microsoft 365.',
          en: 'Automated server backups, technical/financial vendor evaluation, and Microsoft 365 license governance.',
        },
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: { pt: 'Backend & APIs', en: 'Backend & APIs' },
    subtitle: {
      pt: 'Sistemas corporativos, integrações REST e processamento de documentos',
      en: 'Enterprise systems, REST integrations, and document processing',
    },
    items: [
      { name: 'PHP 8.2 / 8.3 / 8.4', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'Adianti Framework (7.x–8.6)', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'APIs REST · JWT · OpenAPI 3.0', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'Laravel 11 (Sanctum · Queues)', level: { pt: 'Intermediário', en: 'Intermediate' } },
      { name: 'Webhooks & PHPUnit', level: { pt: 'Produção', en: 'Production' } },
      { name: 'FPDI · TCPDF · DOMPDF · OpenSpout', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'C# / .NET · Python · Java · Node.js', level: { pt: 'Base prática', en: 'Working base' } },
    ],
  },
  {
    id: 'frontend-mobile',
    title: { pt: 'Frontend & Mobile', en: 'Frontend & Mobile' },
    subtitle: {
      pt: 'Interfaces responsivas, SPAs modernas e apps publicados em lojas',
      en: 'Responsive interfaces, modern SPAs, and published mobile apps',
    },
    items: [
      { name: 'HTML5 / CSS3 · Tailwind · Bootstrap 5', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'JavaScript (ES6+) · TypeScript', level: { pt: 'Intermediário', en: 'Intermediate' } },
      { name: 'Vue 3 (Composition API · Pinia · Vite)', level: { pt: 'Intermediário', en: 'Intermediate' } },
      { name: 'Angular 21 (RxJS · Vitest) & AngularJS', level: { pt: 'Produção', en: 'Production' } },
      { name: 'Ionic 8 + Capacitor 8 (Android & iOS)', level: { pt: 'Produção', en: 'Production' } },
      { name: 'Biometria Nativa · Geolocalização · Xcode', level: { pt: 'Produção', en: 'Production' } },
    ],
  },
  {
    id: 'databases',
    title: { pt: 'Bancos de Dados & IA', en: 'Databases & Applied AI' },
    subtitle: {
      pt: 'Modelagem relacional, otimização em produção e IA aplicada',
      en: 'Relational modeling, production tuning, and applied AI workflows',
    },
    items: [
      { name: 'MySQL 8.0 / 8.4', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'SQL Server & Integração com Legados', level: { pt: 'Intermediário', en: 'Intermediate' } },
      { name: 'PostgreSQL & Redis 7', level: { pt: 'Produção', en: 'Production' } },
      { name: 'Modelagem Relacional & Multi-Tenant', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'Google Gemini API (OCR & Validação Visual)', level: { pt: 'Produção', en: 'Production' } },
    ],
  },
  {
    id: 'cloud-infra',
    title: { pt: 'Cloud, DevOps & Infra', en: 'Cloud, DevOps & Infra' },
    subtitle: {
      pt: 'Operação multi-cloud, containers, redes e segurança corporativa',
      en: 'Multi-cloud operations, containers, networking, and security',
    },
    items: [
      { name: 'AWS (EC2 · RDS · S3 · IAM · Secrets · Amplify)', level: { pt: 'Produção', en: 'Production' } },
      { name: 'Oracle Cloud OCI (ARM VPS · VCN · FinOps)', level: { pt: 'Produção', en: 'Production' } },
      { name: 'Docker · Docker Compose · GitHub Actions', level: { pt: 'Produção', en: 'Production' } },
      { name: 'Ubuntu Linux · Nginx · Apache · Certbot SSL', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'Active Directory · Windows Server · Firewall', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'TCP/IP · DNS · DHCP · Tailscale · OpenSSL', level: { pt: 'Avançado', en: 'Advanced' } },
    ],
  },
  {
    id: 'engineering',
    title: { pt: 'Arquitetura, ERP & Negócio', en: 'Architecture, ERP & Business' },
    subtitle: {
      pt: 'Ciclo completo do levantamento de requisitos à entrega sustentável',
      en: 'Full lifecycle from business discovery to sustainable delivery',
    },
    items: [
      { name: 'Arquitetura de Sistemas & Diagramas', level: { pt: 'Liderança', en: 'Leadership' } },
      { name: 'Levantamento de Requisitos & Regras de Negócio', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'Documentação Técnica, APIs e Infraestrutura', level: { pt: 'Avançado', en: 'Advanced' } },
      { name: 'Mentoria Técnica & Revisão de Código', level: { pt: 'Liderança', en: 'Leadership' } },
      { name: 'ERP · Parametrização Fiscal (NF-e / NFC-e)', level: { pt: 'Experiência prévia', en: 'Prior track' } },
      { name: 'Cotação, FinOps e Contratação de Fornecedores', level: { pt: 'Liderança', en: 'Leadership' } },
    ],
  },
];

export const DIFFERENTIATORS: LocalizedText[] = [
  {
    pt: 'Visão ponta a ponta (Hardware → Rede → Código → Cloud), resolvendo gargalos sem barreiras entre dev e infra.',
    en: 'End-to-end perspective (Hardware → Network → Code → Cloud), resolving bottlenecks without silos between dev and infra.',
  },
  {
    pt: 'Foco em redução de custos e self-hosting estratégico: substituição de SaaS recorrentes e otimização AWS + OCI.',
    en: 'Cost-conscious engineering and strategic self-hosting: replacing costly recurring SaaS tools and optimizing AWS + OCI spend.',
  },
  {
    pt: 'Adoção pragmática de IA em produção (OCR e validação de documentos com Gemini) com retorno operacional imediato.',
    en: 'Pragmatic AI adoption in production (Gemini visual validation & OCR) delivering immediate operational gains.',
  },
  {
    pt: 'Comunicação clara com áreas de negócio e mentoria técnica de desenvolvedores e analistas de infraestrutura.',
    en: 'Clear communication with non-technical stakeholders alongside hands-on mentoring for developers and IT analysts.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ph-dev',
    company: 'PH Recursos Humanos',
    location: 'Curitiba, PR',
    role: {
      pt: 'Desenvolvedor Full Stack / Referência Técnica em TI (Tech Lead)',
      en: 'Full Stack Developer / Technical Lead in IT',
    },
    period: {
      pt: 'Julho de 2024 – Atual',
      en: 'July 2024 – Present',
    },
    summary: {
      pt: 'Liderança técnica no desenvolvimento e sustentação de aproximadamente 7 sistemas internos e 7 aplicativos Android/iOS para o grupo empresarial (RH, facilities e eventos), cobrindo requisitos, arquitetura, código, nuvem e orientação de equipe.',
      en: 'Technical leadership building and sustaining ~7 internal web platforms and 7 Android/iOS apps across the business group (HR, facilities, and events), spanning discovery, architecture, engineering, cloud operations, and team mentoring.',
    },
    highlights: [
      {
        pt: 'Desenvolvimento completo (backend, frontend, banco de dados e cloud) com PHP, Adianti, Laravel, Vue.js, MySQL, SQL Server e APIs REST.',
        en: 'End-to-end engineering across PHP, Adianti, Laravel, Vue.js, MySQL, SQL Server, and REST APIs.',
      },
      {
        pt: 'Administração de ambientes AWS (EC2, RDS, S3, IAM, Secrets Manager, snapshots) e consolidação de cargas em Oracle Cloud ARM com foco em FinOps.',
        en: 'Administering AWS production environments (EC2, RDS, S3, IAM, Secrets Manager, snapshots) and Oracle Cloud ARM consolidation with FinOps focus.',
      },
      {
        pt: 'Avaliação técnica e financeira de softwares, negociação com fornecedores, segurança corporativa e orientação de profissionais de Dev e Infra.',
        en: 'Technical and financial vendor evaluation, license negotiation, corporate security, and mentoring Dev & Infrastructure staff.',
      },
    ],
    outcomes: [
      {
        pt: 'Automação de backups em servidor eliminando rotina manual que consumia grande parte da manhã.',
        en: 'Automated server backup pipelines eliminating hours of daily manual intervention.',
      },
      {
        pt: 'Sistemas próprios para patrimônio/envios, certificados digitais (substituindo pendrives) e holerites com apps mobile.',
        en: 'In-house platforms for asset tracking, digital certificate management (replacing USB drives), and mobile payslip delivery.',
      },
      {
        pt: 'Implantação de firewall de terceiro, integração com sistema financeiro legado SQL Server e onboarding com IA.',
        en: 'Deployed third-party corporate firewall, legacy SQL Server financial integration, and AI document onboarding.',
      },
    ],
  },
  {
    id: 'raltec',
    company: 'RALTEC Tecnologia da Informação Ltda',
    location: 'Curitiba, PR',
    role: {
      pt: 'Analista de Implantação & Suporte ERP',
      en: 'ERP Implementation & Support Analyst',
    },
    period: {
      pt: 'Janeiro de 2023 – Julho de 2024',
      en: 'January 2023 – July 2024',
    },
    summary: {
      pt: 'Implantação de ERPs Web, Delphi e aplicativos Android, combinando análise de bugs em C# e AngularJS com regras fiscais e validação de qualidade em produção.',
      en: 'Deployed Web ERPs, Delphi systems, and Android apps while debugging C# / AngularJS codebases, configuring fiscal rules, and validating production data.',
    },
    highlights: [
      {
        pt: 'Análise e correção de bugs em aplicações C# e AngularJS e saneamento de dados em homologação e produção.',
        en: 'Bug analysis and fixes across C# and AngularJS applications plus staging and production data diagnostics.',
      },
      {
        pt: 'Parametrização fiscal completa, posições fiscais e apoio operacional em NF-e, NFC-e, devoluções e remessas.',
        en: 'Full Brazilian fiscal parametrization and client support for NF-e, NFC-e, returns, and dispatch workflows.',
      },
      {
        pt: 'Testes de qualidade (QA) em aplicativos móveis e ERPs durante implantações em clientes.',
        en: 'Quality assurance testing on mobile applications and ERPs throughout customer go-lives.',
      },
    ],
  },
  {
    id: 'ph-infra',
    company: 'PH Recursos Humanos',
    location: 'Curitiba, PR',
    role: {
      pt: 'Técnico em Informática & Infraestrutura',
      en: 'IT Infrastructure & Support Technician',
    },
    period: {
      pt: 'Julho de 2019 – Janeiro de 2023',
      en: 'July 2019 – January 2023',
    },
    summary: {
      pt: 'Responsável pela sustentação de infraestrutura local, redes, estações Windows, acessos, backups e atendimento técnico aos usuários corporativos.',
      en: 'Managed on-premise infrastructure, corporate networking, Windows workstations, access control, backup routines, and end-user support.',
    },
    highlights: [
      {
        pt: 'Diagnóstico de redes, administração de acessos, manutenção preventiva/corretiva de hardware e impressoras de rede.',
        en: 'Network troubleshooting, access administration, and preventive/corrective hardware and printer maintenance.',
      },
      {
        pt: 'Execução de rotinas de backup, configuração de Microsoft 365/Outlook e cotação de equipamentos de TI.',
        en: 'Backup operations, Microsoft 365/Outlook administration, and IT hardware procurement.',
      },
    ],
  },
  {
    id: 'edutronicos',
    company: 'Edutronicos',
    location: 'Curitiba, PR',
    role: {
      pt: 'Proprietário / Técnico de Informática',
      en: 'Founder / Field IT Technician',
    },
    period: {
      pt: 'Janeiro de 2012 – Fevereiro de 2019',
      en: 'January 2012 – February 2019',
    },
    summary: {
      pt: 'Empreendimento próprio voltado à prestação de serviços de tecnologia, infraestrutura e suporte técnico em campo para empresas de TI de outros estados.',
      en: 'Founded and operated an IT services business delivering field infrastructure support, installations, and managed troubleshooting for out-of-state technology firms.',
    },
    highlights: [
      {
        pt: 'Atendimento remoto e presencial, gestão de chamados, redes, servidores, backups e venda técnica de equipamentos.',
        en: 'On-site and remote technical support, ticket management, networking, backups, and hardware provisioning.',
      },
    ],
  },
];

export const EDUCATION = {
  degree: {
    pt: 'Graduação em Análise e Desenvolvimento de Sistemas',
    en: 'B.S. in Systems Analysis and Development',
  },
  institution: 'UniDomBosco — Curitiba, PR',
  period: '2023 – 2025',
};

export const CERTIFICATIONS: LocalizedText[] = [
  { pt: 'PHP com MySQL — Segurança e níveis de acesso', en: 'PHP & MySQL — Security and Access Levels' },
  { pt: 'PHP com MySQL — Criando um CRUD', en: 'PHP & MySQL — Full CRUD Engineering' },
  { pt: 'MySQL — Modelagem e Consultas', en: 'MySQL — Relational Modeling & Queries' },
  { pt: 'JavaScript — Fundamentos', en: 'JavaScript — Foundations' },
  { pt: 'Introdução aos Servidores de Rede', en: 'Introduction to Network Servers' },
  { pt: 'Redes de Computadores, Wireless e Cabeamento Estruturado', en: 'Computer Networks, Wireless & Structured Cabling' },
];
