import type { ProjectCase } from '../types/portfolio';

export const PROJECTS: ProjectCase[] = [
  {
    id: 'plataforma-documentos-trabalhistas',
    index: '01',
    category: 'production-web',
    categoryLabel: {
      pt: 'Plataforma Principal • Web + Android + AWS',
      en: 'Flagship Platform • Web + Android + AWS',
    },
    title: {
      pt: 'Plataforma de Envio de Documentos Trabalhistas',
      en: 'Labor Documents Distribution Platform',
    },
    summary: {
      pt: 'Sistema corporativo em produção para disponibilização digital de holerites, rescisões, contratos e avisos de férias, com processamento automático de PDFs no backend e acesso dos colaboradores por aplicativos Android.',
      en: 'Production enterprise platform delivering payslips, termination documents, contracts, and vacation notices digitally, combining automated backend PDF splitting with Android mobile access.',
    },
    metrics: [
      {
        value: { pt: '7', en: '7' },
        label: { pt: 'empresas atendidas', en: 'companies served' },
      },
      {
        value: { pt: '11.295', en: '11,295' },
        label: { pt: 'usuários cadastrados', en: 'registered users' },
      },
      {
        value: { pt: '92.232', en: '92,232' },
        label: { pt: 'documentos carregados', en: 'documents uploaded' },
      },
    ],
    problem: {
      pt: 'A entrega mensal de holerites e documentos trabalhistas exigia separação manual de PDFs extensos gerados pela contabilidade e distribuição descentralizada para funcionários externos.',
      en: 'Monthly payroll and labor document delivery required manually splitting large accounting PDF batches and distributing files to external staff without centralized tracking.',
    },
    solution: {
      pt: 'Desenvolvimento e evolução em PHP/MySQL com Adianti, leitura e separação automática de PDF único por colaborador, hospedagem em Amazon EC2, banco em RDS, documentos armazenados no S3 e acesso por aplicativos Android em Vue.js com Ionic.',
      en: 'Built and evolved in PHP/MySQL with Adianti to parse and split consolidated PDFs per employee automatically, hosted on Amazon EC2 with RDS MySQL, S3 document storage, and Vue.js/Ionic Android apps.',
    },
    result: {
      pt: 'Operação contínua em produção atendendo 7 empresas, com 11.295 usuários cadastrados e 92.232 documentos carregados, eliminando a separação manual de páginas no RH.',
      en: 'Continuous production operation serving 7 companies, 11,295 registered users, and 92,232 uploaded documents, eliminating manual PDF splitting for HR.',
    },
    stack: [
      'PHP (Adianti)',
      'MySQL',
      'APIs REST',
      'Amazon EC2',
      'Amazon RDS',
      'Amazon S3',
      'Vue.js',
      'Ionic (Android)',
    ],
    mediaType: 'hybrid',
    screenshots: [
      {
        id: 'holerite-upload',
        src: '/assets/projects/holerites-upload.webp',
        module: {
          pt: 'Upload de PDF único com separação automática',
          en: 'Single-PDF upload with automated splitting',
        },
        caption: {
          pt: 'Envio direto do PDF consolidado do IOB Gestão Contábil: o backend lê, separa cada página por colaborador e disponibiliza holerites, 13º, férias, rescisões e informes nos aplicativos.',
          en: 'Direct upload of consolidated accounting PDFs: the backend parses and splits pages per employee, publishing payslips, vacation, termination, and tax forms to the apps.',
        },
        alt: {
          pt: 'Tela de carregamento de PDF único de documentos trabalhistas com separação automática por funcionário',
          en: 'Labor documents upload screen showing automated single-PDF splitting per employee',
        },
      },
    ],
    diagramTitle: {
      pt: 'Arquitetura em Produção (AWS + Android)',
      en: 'Production Architecture (AWS + Android)',
    },
    diagramSubtitle: {
      pt: 'Do upload único de PDF no portal web à consulta autenticada nos aplicativos Android',
      en: 'From unified PDF upload on the web portal to authenticated Android app access',
    },
    diagramNodes: [
      {
        id: 'doc-1',
        step: '01',
        title: { pt: 'Portal Web PHP/Adianti', en: 'PHP/Adianti Web Portal' },
        subtitle: { pt: 'Upload em lote (IOB)', en: 'Batch PDF upload' },
        layer: { pt: 'Ingestão', en: 'Ingestion' },
        detail: {
          pt: 'O RH sobe um único PDF com dezenas ou centenas de páginas de holerites, rescisões, contratos ou avisos de férias.',
          en: 'HR uploads a single consolidated PDF containing payslips, terminations, contracts, or vacation notices.',
        },
        technologies: ['PHP', 'Adianti', 'Leitura de PDF'],
      },
      {
        id: 'doc-2',
        step: '02',
        title: { pt: 'Processamento em EC2', en: 'Amazon EC2 Processing' },
        subtitle: { pt: 'Separação por colaborador', en: 'Per-employee splitting' },
        layer: { pt: 'Backend', en: 'Backend' },
        detail: {
          pt: 'A aplicação em Amazon EC2 identifica cada documento, separa individualmente os arquivos e registra os vínculos e acessos via API REST.',
          en: 'The Amazon EC2 application identifies each employee document, splits individual files, and exposes authenticated REST endpoints.',
        },
        technologies: ['Amazon EC2', 'APIs REST', 'PHP'],
      },
      {
        id: 'doc-3',
        step: '03',
        title: { pt: 'Amazon RDS + S3', en: 'Amazon RDS + S3' },
        subtitle: { pt: 'Dados e arquivos isolados', en: 'Data & object storage' },
        layer: { pt: 'Persistência AWS', en: 'AWS Persistence' },
        detail: {
          pt: 'Metadados, empresas e histórico ficam no banco MySQL gerenciado (Amazon RDS), enquanto os 92.232 documentos são armazenados com segurança no Amazon S3.',
          en: 'Metadata, companies, and access logs live in managed MySQL (Amazon RDS), while all 92,232 documents are stored securely in Amazon S3.',
        },
        technologies: ['Amazon RDS (MySQL)', 'Amazon S3', 'IAM', 'Secrets Manager'],
      },
      {
        id: 'doc-4',
        step: '04',
        title: { pt: 'Apps Android Vue/Ionic', en: 'Vue/Ionic Android Apps' },
        subtitle: { pt: '11.295 usuários cadastrados', en: '11,295 registered users' },
        layer: { pt: 'Mobile Android', en: 'Android Mobile' },
        detail: {
          pt: 'Colaboradores das 7 empresas atendidas consultam documentos trabalhistas diretamente no celular pelos aplicativos Android em produção.',
          en: 'Employees across the 7 served companies view their labor documents directly on Android apps in production.',
        },
        technologies: ['Vue.js', 'Ionic', 'Android'],
      },
    ],
  },
  {
    id: 'controle-interno-patrimonio-certificados',
    index: '02',
    category: 'production-web',
    categoryLabel: {
      pt: 'Sistema Interno • 3 Telas em Produção',
      en: 'Internal System • 3 Live Screens',
    },
    title: {
      pt: 'Sistema de Controle Interno, Patrimônio e Certificados Digitais',
      en: 'Internal Control, Asset Tracking & Digital Certificates System',
    },
    summary: {
      pt: 'Plataforma web interna que centralizou o controle de estoque e envio de equipamentos/uniformes, gestão de certificados digitais com alerta de vencimento e registro de recepção.',
      en: 'Internal web platform centralizing equipment and uniform inventory tracking, authenticated digital certificate management with expiration alerts, and visitor reception logs.',
    },
    problem: {
      pt: 'O controle de patrimônio, envio/recebimento de equipamentos e uniformes era mantido em planilhas Excel, e os certificados digitais corporativos ficavam armazenados em pendrives sem controle centralizado de vencimentos.',
      en: 'Asset tracking, equipment shipments, and uniform inventory relied on manual Excel spreadsheets, while corporate digital certificates were stored on USB drives without centralized expiration tracking.',
    },
    solution: {
      pt: 'Sistema web modular em PHP (Adianti) e MySQL com histórico Kardex de movimentações, módulo autenticado de certificados digitais por emissor e validade, e controle de visitas na recepção.',
      en: 'Modular PHP (Adianti) and MySQL web application providing Kardex movement reports, an authenticated digital certificate vault tracking issuing CAs and validity dates, and visitor reception logging.',
    },
    result: {
      pt: 'Substituição das planilhas manuais por consulta centralizada com saldo atualizado, histórico de envios e visibilidade imediata dos dias restantes para renovação de cada certificado.',
      en: 'Replaced manual spreadsheets with real-time stock balances, shipment history, and clear visibility into remaining days before each digital certificate expires.',
    },
    stack: ['PHP (Adianti)', 'MySQL', 'HTML/CSS', 'JavaScript', 'Relatórios PDF'],
    mediaType: 'screenshots',
    screenshots: [
      {
        id: 'ci-estoque',
        src: '/assets/projects/controle-estoque.webp',
        module: {
          pt: 'Relatório de Estoque e Envios (Kardex)',
          en: 'Inventory & Shipments Report (Kardex)',
        },
        caption: {
          pt: 'Controle de equipamentos, chips de operadora e uniformes com filtros por período e contrato, exibindo histórico de movimentação e saldo atual.',
          en: 'Tracking of IT equipment, carrier SIM cards, and uniforms with date and contract filters, movement history, and current balances.',
        },
        alt: {
          pt: 'Tela de Relatório de Estoque e Envios com histórico Kardex e saldo atual',
          en: 'Inventory and Shipments Report screen displaying Kardex history and current stock balance',
        },
      },
      {
        id: 'ci-certificados',
        src: '/assets/projects/controle-certificados.webp',
        module: {
          pt: 'Gestão de Certificados Digitais',
          en: 'Digital Certificates Management',
        },
        caption: {
          pt: 'Listagem autenticada com emissor (CA), datas de emissão e validade e contagem automática de dias restantes (coluna de titulares ocultada para preservação de privacidade).',
          en: 'Authenticated listing displaying issuing CA, issue and expiry dates, and automated remaining-days status (holder names redacted for privacy).',
        },
        alt: {
          pt: 'Tabela de Certificados Digitais com emissor CA, datas de validade e contagem de dias restantes, com nomes de titulares ocultados',
          en: 'Digital Certificates table showing CA issuer, validity dates, and remaining days with holder column redacted',
        },
      },
      {
        id: 'ci-recepcao',
        src: '/assets/projects/controle-recepcao.webp',
        module: {
          pt: 'Controle de Recepção e Visitas',
          en: 'Reception & Visitor Logging',
        },
        caption: {
          pt: 'Formulário de registro de visita com documento, empresa, responsável e horário de entrada/saída (listagem de fundo desfocada para não expor dados pessoais).',
          en: 'Visitor check-in modal capturing document ID, company, host, and timestamps (background table blurred to protect personal data).',
        },
        alt: {
          pt: 'Modal de Registro de Visita do módulo Controle de Recepção com tabela de fundo desfocada para privacidade',
          en: 'Register Visit modal in the Reception Control module with blurred background table for privacy',
        },
      },
    ],
  },
  {
    id: 'portal-intranet-chamados',
    index: '03',
    category: 'production-web',
    categoryLabel: {
      pt: 'Portal Interno • 2 Telas em Produção',
      en: 'Internal Portal • 2 Live Screens',
    },
    title: {
      pt: 'Portal Interno Corporativo e Abertura de Chamados de TI',
      en: 'Corporate Internal Portal & IT Ticket Intake',
    },
    summary: {
      pt: 'Página inicial interna que reúne os sistemas desenvolvidos pela empresa, ramais, utilitários locais de PDF e abertura estruturada de chamados de TI com notificação direta no WhatsApp.',
      en: 'Internal company hub centralizing in-house web systems, department contacts, local PDF tools, and structured IT support requests dispatched directly to WhatsApp.',
    },
    problem: {
      pt: 'Usuários acessavam links dispersos no dia a dia e abriam solicitações de suporte sem informar setor, ramal ou evidência do erro, atrasando o atendimento.',
      en: 'Staff relied on scattered bookmarks and submitted unstructured IT support messages missing department, extension, or error screenshots.',
    },
    solution: {
      pt: 'Interface leve e responsiva reunindo atalhos para os sistemas internos e um modal guiado de abertura de chamado com campos obrigatórios e anexo opcional de print.',
      en: 'Lightweight responsive hub gathering all internal system links alongside a guided support modal enforcing required context fields and optional screenshot attachment.',
    },
    result: {
      pt: 'Acesso padronizado aos sistemas corporativos em um único endereço e chamados de suporte entregues à equipe já com contexto completo.',
      en: 'Standardized one-stop access to internal tools and cleaner IT tickets arriving with full diagnostic context on the first message.',
    },
    stack: ['HTML/CSS', 'JavaScript', 'PHP', 'Integração WhatsApp'],
    mediaType: 'screenshots',
    screenshots: [
      {
        id: 'intra-hub',
        src: '/assets/projects/intranet-hub.webp',
        module: {
          pt: 'Painel Inicial Corporativo',
          en: 'Corporate Startpage Hub',
        },
        caption: {
          pt: 'Atalhos organizados para Controle Interno, Controle de Processos, Ramais, Consulta de Pagamentos, Envio de Documentos e ferramentas diárias.',
          en: 'Organized access to Internal Control, Process Tracking, Directory, Payment Lookup, Document Dispatch, and everyday utilities.',
        },
        alt: {
          pt: 'Tela do Portal Interno Corporativo com cartões de acesso aos sistemas internos e atalhos',
          en: 'Corporate Internal Portal displaying internal system cards and quick shortcuts',
        },
      },
      {
        id: 'intra-chamado',
        src: '/assets/projects/intranet-chamado.webp',
        module: {
          pt: 'Modal Abrir Chamado para a TI',
          en: 'Open IT Support Ticket Modal',
        },
        caption: {
          pt: 'Coleta estruturada de nome, setor/ramal, descrição do problema e anexo de print, encaminhando a notificação diretamente para o WhatsApp da TI.',
          en: 'Structured intake for requester name, department/extension, issue description, and optional screenshot, notifying IT directly via WhatsApp.',
        },
        alt: {
          pt: 'Modal de abertura de chamado para a TI com campos de nome, setor, descrição e anexo de print',
          en: 'Open IT Ticket modal with fields for name, department, issue description, and screenshot upload',
        },
      },
    ],
  },
  {
    id: 'ponto-eletronico-api-documentos',
    index: '04',
    category: 'integrations',
    categoryLabel: {
      pt: 'APIs REST & Android • Fluxo Técnico',
      en: 'REST APIs & Android • Technical Flow',
    },
    title: {
      pt: 'Controle de Ponto, Coleta de Documentos via API e Reconhecimento Facial',
      en: 'Time Tracking, API Document Collection & Android Facial Recognition',
    },
    summary: {
      pt: 'Atuação em projetos integrados de controle de ponto eletrônico, coleta digital de documentos por API REST e validação com reconhecimento facial em dispositivos Android.',
      en: 'Contribution across integrated electronic time-tracking workflows, REST API document collection, and facial recognition validation on Android devices.',
    },
    problem: {
      pt: 'Empresas com colaboradores distribuídos em postos externos precisam registrar jornada com segurança e coletar documentos admissionais sem retrabalho manual entre unidades.',
      en: 'Companies with employees distributed across external sites need reliable attendance logging and digital onboarding document collection without manual cross-unit rework.',
    },
    solution: {
      pt: 'Backend e APIs REST em PHP (Adianti) e MySQL integrando registros de ponto, envio de documentos por endpoints autenticados e comunicação com dispositivos Android com reconhecimento facial.',
      en: 'PHP (Adianti) and MySQL backend with authenticated REST APIs connecting attendance records, document collection endpoints, and facial-recognition Android devices.',
    },
    result: {
      pt: 'Fluxo unificado entre coleta em campo e gestão interna de RH, com rastreabilidade dos registros e menor digitação manual de dados.',
      en: 'Unified pipeline linking field capture with internal HR workflows, improving auditability and reducing manual data entry.',
    },
    note: {
      pt: 'Nota técnica: uma nova geração de arquitetura para o módulo de ponto (explorando Laravel e Vue) está apenas em estudo/construção — a operação atual em produção roda em PHP/Adianti e MySQL.',
      en: 'Technical note: a next-generation architecture exploring Laravel and Vue is strictly in study/early construction — current production runs on PHP/Adianti and MySQL.',
    },
    stack: ['PHP (Adianti)', 'MySQL', 'APIs REST', 'Android', 'Integração Biométrica'],
    mediaType: 'diagram',
    diagramTitle: {
      pt: 'Fluxo de Ponto e Coleta de Documentos via API',
      en: 'Time-Tracking & API Document Collection Flow',
    },
    diagramSubtitle: {
      pt: 'Integração entre dispositivos Android em campo, APIs REST e base corporativa',
      en: 'Integration between field Android devices, REST APIs, and corporate database',
    },
    diagramNodes: [
      {
        id: 'pt-1',
        step: '01',
        title: { pt: 'Dispositivos Android', en: 'Android Devices' },
        subtitle: { pt: 'Ponto e reconhecimento facial', en: 'Attendance & facial check' },
        layer: { pt: 'Campo', en: 'Field' },
        detail: {
          pt: 'Registro de ponto eletrônico em dispositivos Android com validação por reconhecimento facial e coleta de documentos em campo.',
          en: 'Electronic attendance capture on Android devices using facial recognition alongside field document submission.',
        },
        technologies: ['Android', 'Reconhecimento Facial', 'Coleta Digital'],
      },
      {
        id: 'pt-2',
        step: '02',
        title: { pt: 'APIs REST Autenticadas', en: 'Authenticated REST APIs' },
        subtitle: { pt: 'PHP / Adianti', en: 'PHP / Adianti' },
        layer: { pt: 'Integração', en: 'Integration' },
        detail: {
          pt: 'Exposição e consumo de APIs REST documentadas para receber marcações, validar regras de negócio e trafegar documentos com segurança.',
          en: 'Documented REST APIs validating business rules, ingesting attendance records, and handling document uploads securely.',
        },
        technologies: ['PHP (Adianti)', 'APIs REST', 'Autenticação'],
      },
      {
        id: 'pt-3',
        step: '03',
        title: { pt: 'Persistência & Regras', en: 'Persistence & Rules' },
        subtitle: { pt: 'MySQL e SQL Server', en: 'MySQL & SQL Server' },
        layer: { pt: 'Dados', en: 'Data' },
        detail: {
          pt: 'Modelagem relacional de funcionários, contratos e ocorrências, integrando com bases corporativas para fechamento e relatórios.',
          en: 'Relational modeling for employees, contracts, and logs integrated with corporate databases for reporting and monthly close.',
        },
        technologies: ['MySQL', 'SQL Server', 'Modelagem Relacional'],
      },
      {
        id: 'pt-4',
        step: '04',
        title: { pt: 'Gestão Web de RH', en: 'HR Web Management' },
        subtitle: { pt: 'Espelhos e conferência', en: 'Timesheets & review' },
        layer: { pt: 'Operação', en: 'Operations' },
        detail: {
          pt: 'Acompanhamento de registros, conferência documental e emissão de relatórios operacionais pela equipe de RH.',
          en: 'Centralized attendance review, document verification, and operational reporting for HR analysts.',
        },
        technologies: ['PHP', 'HTML/CSS', 'Relatórios'],
      },
    ],
  },
  {
    id: 'integracao-legado-financeiro',
    index: '05',
    category: 'integrations',
    categoryLabel: {
      pt: 'Integração com Legado • SQL Server',
      en: 'Legacy Integration • SQL Server',
    },
    title: {
      pt: 'Integração e Consulta Web para Sistema Financeiro Legado',
      en: 'Web Query & Integration Layer for Legacy Financial System',
    },
    summary: {
      pt: 'Aplicação web dedicada à consulta segura de dados cadastrais e histórico de pagamentos armazenados em sistema financeiro legado via SQL Server.',
      en: 'Dedicated web application enabling safe lookup of employee records and payment history stored in a legacy SQL Server financial system.',
    },
    problem: {
      pt: 'A conferência de pagamentos de funcionários exigia operar diretamente um sistema financeiro legado, expondo a base a riscos operacionais e tornando consultas rotineiras lentas.',
      en: 'Verifying employee payments required direct access to a legacy financial ERP, creating operational risk and slowing down routine inquiries.',
    },
    solution: {
      pt: 'Camada web em PHP (Adianti) conectada à base SQL Server com consultas otimizadas por nome ou CPF, restrição de acesso por usuário/empresa e emissão de relatórios em PDF.',
      en: 'PHP (Adianti) web layer connected to SQL Server featuring fast name/ID queries, user and company-scoped access rules, and PDF statement generation.',
    },
    result: {
      pt: 'Consultas rápidas pelo navegador sem acesso direto ao software legado, com controle de permissões e registro de uso.',
      en: 'Fast browser-based lookups without exposing the legacy client directly, backed by permission controls and usage logging.',
    },
    stack: ['PHP (Adianti)', 'SQL Server', 'MySQL', 'SQL', 'Relatórios PDF'],
    mediaType: 'diagram',
    diagramTitle: {
      pt: 'Camada de Consulta sobre Base Financeira Legada',
      en: 'Read-Safe Query Layer over Legacy Financial DB',
    },
    diagramSubtitle: {
      pt: 'Acesso controlado por perfil sem alterar a operação do sistema legado',
      en: 'Permission-scoped lookups without disrupting the legacy ERP',
    },
    diagramNodes: [
      {
        id: 'leg-1',
        step: '01',
        title: { pt: 'Acesso Autenticado', en: 'Authenticated Access' },
        subtitle: { pt: 'Perfis e grupos', en: 'Roles & groups' },
        layer: { pt: 'Segurança', en: 'Security' },
        detail: {
          pt: 'Autenticação de operadores no portal web com restrição de visualização por empresa e registro de auditoria.',
          en: 'Browser login with company-scoped visibility restrictions and query audit logging.',
        },
        technologies: ['PHP (Adianti)', 'Controle de Acesso'],
      },
      {
        id: 'leg-2',
        step: '02',
        title: { pt: 'Consultas SQL Otimizadas', en: 'Optimized SQL Queries' },
        subtitle: { pt: 'Busca por nome ou CPF', en: 'Name or ID search' },
        layer: { pt: 'Regras', en: 'Rules' },
        detail: {
          pt: 'Filtros paginados e subconsultas SQL garantindo resposta rápida mesmo em históricos extensos de pagamento.',
          en: 'Paginated filters and scoped SQL queries delivering fast responses across large payment histories.',
        },
        technologies: ['SQL', 'SQL Server', 'MySQL'],
      },
      {
        id: 'leg-3',
        step: '03',
        title: { pt: 'Base Financeira Legada', en: 'Legacy Financial DB' },
        subtitle: { pt: 'Leitura controlada', en: 'Read-safe integration' },
        layer: { pt: 'Legado', en: 'Legacy' },
        detail: {
          pt: 'Integração direta somente leitura com dados cadastrais, contas bancárias e repasses do sistema financeiro.',
          en: 'Read-safe integration pulling employee records, bank details, and transfer history from the legacy database.',
        },
        technologies: ['SQL Server', 'Integração Legado'],
      },
      {
        id: 'leg-4',
        step: '04',
        title: { pt: 'Emissão de Relatórios', en: 'PDF Reporting' },
        subtitle: { pt: 'Demonstrativos em PDF', en: 'Payment statements' },
        layer: { pt: 'Saída', en: 'Output' },
        detail: {
          pt: 'Geração de relatórios padronizados em PDF para conferência financeira e atendimento interno.',
          en: 'One-click generation of standardized PDF payment statements for internal support and auditing.',
        },
        technologies: ['PDF', 'PHP'],
      },
    ],
  },
];
