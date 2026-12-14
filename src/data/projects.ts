import type { ProjectCase, ProjectScreenshot } from '../types/portfolio';

export const HERO_FEATURED_SCREENS: ProjectScreenshot[] = [
  {
    id: 'hero-intranet',
    src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.10.14_063d8c87.png',
    module: {
      pt: 'Portal Corporativo · Intranet',
      en: 'Corporate Portal · Intranet',
    },
    caption: {
      pt: 'Hub central corporativo com clima de Curitiba, relógio, acesso unificado aos sistemas internos e ferramentas locais como iLovePDF.',
      en: 'Central corporate hub featuring local weather, clock, unified shortcuts to internal systems, and self-hosted tools like local iLovePDF.',
    },
    alt: {
      pt: 'Tela inicial do Portal Corporativo Intranet com atalhos de sistemas internos e clima de Curitiba',
      en: 'Corporate Intranet Portal dashboard with internal system shortcuts and Curitiba weather widget',
    },
  },
  {
    id: 'hero-login',
    src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.11.54_be298787.png',
    module: {
      pt: 'Controle Interno · Acesso Multi-Unidade',
      en: 'Internal Control · Multi-Unit Auth',
    },
    caption: {
      pt: 'Tela de autenticação do ecossistema Controle Interno com seleção de unidade e idioma para gestão de certificados, fichas e estoque.',
      en: 'Authentication screen for the Internal Control platform supporting business unit selection and localization for certificates, records, and inventory.',
    },
    alt: {
      pt: 'Tela de login do sistema Controle Interno com seleção de unidade e idioma',
      en: 'Internal Control system login screen with unit and language selectors',
    },
  },
  {
    id: 'hero-holerites',
    src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.11.17_b4180ecf.png',
    module: {
      pt: 'Holerites · Separação Automática de PDFs',
      en: 'Payslips · Automated PDF Splitting',
    },
    caption: {
      pt: 'Módulo de importação de PDF único do IOB Gestão Contábil que lê, separa automaticamente até 200+ páginas e entrega a cada colaborador.',
      en: 'Single-PDF upload workflow from IOB Accounting that parses, splits 200+ pages automatically, and routes documents to each employee.',
    },
    alt: {
      pt: 'Tela Carregar Documentos do sistema de holerites com envio de PDF único IOB',
      en: 'Document upload screen for automated IOB payroll PDF parsing and distribution',
    },
  },
  {
    id: 'hero-certificados',
    src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.04.34_2772fb59.png',
    module: {
      pt: 'Certificados Digitais · Controle de Validade',
      en: 'Digital Certificates · Expiry Tracking',
    },
    caption: {
      pt: 'Monitoramento autenticado de certificados digitais corporativos com emissor CA, datas de emissão/validade e contagem regressiva de dias.',
      en: 'Authenticated corporate digital certificate vault tracking issuing CAs, validity dates, and automated day countdowns.',
    },
    alt: {
      pt: 'Tabela de gestão de certificados digitais com contagem regressiva de validade',
      en: 'Digital certificates management table showing validity countdowns',
    },
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'controle-interno',
    index: '01',
    category: 'corporate',
    categoryLabel: {
      pt: 'Sistema Corporativo · 4 Telas Reais',
      en: 'Enterprise System · 4 Live Screens',
    },
    year: '2024 – 2026',
    role: {
      pt: 'Arquitetura, Desenvolvimento & Docker',
      en: 'Architecture, Full Stack & Docker',
    },
    title: {
      pt: 'Plataforma de Controle Interno, Patrimônio e Certificados Digitais',
      en: 'Corporate Internal Control, Asset Inventory & Digital Certificates',
    },
    summary: {
      pt: 'Portal modular que centralizou operações de TI, administrativo, recepção e RH em uma única base auditável — substituindo planilhas Excel dispersas e o armazenamento inseguro de certificados digitais em pendrives.',
      en: 'Modular internal portal unifying IT assets, uniform inventory, reception logs, and digital certificates into one auditable platform — replacing fragmented Excel spreadsheets and USB-stored certificates.',
    },
    problem: {
      pt: 'Controles de equipamentos, chips, uniformes, visitas e vencimentos de certificados digitais estavam espalhados em planilhas manuais e mídias físicas sem rastreabilidade.',
      en: 'Equipment tracking, SIM cards, uniforms, visitor logs, and digital certificate expirations were scattered across manual spreadsheets and physical USB drives with zero audit trail.',
    },
    solution: {
      pt: 'Arquitetura modular em PHP 8.4 + Adianti + MySQL 8.4 containerizada em Docker Compose com serviço Scheduler dedicado (execução a cada 5 min) e montagem nativa de compartilhamentos de rede SMB/CIFS.',
      en: 'Modular PHP 8.4 + Adianti + MySQL 8.4 platform deployed via Docker Compose with a dedicated 5-minute scheduler container and native corporate SMB/CIFS network mounts.',
    },
    impact: [
      {
        pt: 'Substituiu planilhas de patrimônio e Kardex por relatórios instantâneos de movimentação e saldo.',
        en: 'Replaced manual inventory spreadsheets with real-time Kardex movement history and stock balances.',
      },
      {
        pt: 'Cofre autenticado de certificados digitais com contagem regressiva de vencimentos por CA.',
        en: 'Authenticated digital certificate vault featuring automated expiration countdowns by CA.',
      },
      {
        pt: 'Pesquisa de alta velocidade em bases Excel de candidatos usando PhpSpreadsheet e OpenSpout.',
        en: 'High-speed candidate spreadsheet indexing powered by PhpSpreadsheet and OpenSpout.',
      },
    ],
    repositories: ['controle-interno', 'controleInternoCerts'],
    stack: [
      'PHP 8.4',
      'Adianti Framework',
      'MySQL 8.4',
      'Docker Compose',
      'Scheduler',
      'SMB/CIFS',
      'OpenSpout',
      'TCPDF',
    ],
    mediaType: 'screenshots',
    featured: true,
    screenshots: [
      {
        id: 'ci-login',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.11.54_be298787.png',
        module: {
          pt: 'Autenticação Multi-Unidade',
          en: 'Multi-Unit Login',
        },
        caption: {
          pt: 'Portal de acesso centralizado com seleção de unidade de negócio e idioma para os módulos de Certificados, Fichas e Estoque.',
          en: 'Centralized sign-in screen with business unit and language selectors unifying Certificates, Employee Records, and Inventory.',
        },
        alt: {
          pt: 'Tela de login do Controle Interno com seleção de unidade e idioma',
          en: 'Internal Control login interface with unit and language selectors',
        },
      },
      {
        id: 'ci-certificados',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.04.34_2772fb59.png',
        module: {
          pt: 'Certificados Digitais',
          en: 'Digital Certificates',
        },
        caption: {
          pt: 'Controle de certificados digitais por titular e emissor (AC Online RFB, AC Valid) com indicador automático de dias restantes até o vencimento.',
          en: 'Digital certificate registry tracking holder, issuing CA, issuance/expiration dates, and remaining validity days.',
        },
        alt: {
          pt: 'Listagem de Certificados Digitais com emissor CA, datas e dias restantes',
          en: 'Digital Certificates listing with CA issuer, dates, and days remaining',
        },
      },
      {
        id: 'ci-estoque',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.07.02_131e5728.png',
        module: {
          pt: 'Estoque, Patrimônio & Kardex',
          en: 'Inventory, Assets & Kardex',
        },
        caption: {
          pt: 'Relatório gerencial de estoque e envios cobrindo equipamentos de TI, chips de operadora e uniformes com filtros por período e contrato.',
          en: 'Stock and shipment ledger covering IT hardware, carrier SIM cards, and uniforms with date-range and contract filters.',
        },
        alt: {
          pt: 'Tela de Relatório de Estoque e Envios mostrando histórico Kardex de movimentação',
          en: 'Inventory and Shipment Report screen showing Kardex movement ledger',
        },
      },
      {
        id: 'ci-recepcao',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.07.52_9684d151.png',
        module: {
          pt: 'Controle de Recepção & Visitas',
          en: 'Reception & Visitor Control',
        },
        caption: {
          pt: 'Registro completo de visitantes com documento RG/CPF, empresa, responsável pelo atendimento, horários de entrada/saída e captura de foto.',
          en: 'Visitor registration workflow capturing ID document, company, host, entry/exit timestamps, and photo attachment.',
        },
        alt: {
          pt: 'Tela de Controle de Recepção com modal de Registro de Visita aberto',
          en: 'Reception Control screen with Register Visit modal open',
        },
      },
    ],
  },
  {
    id: 'portal-intranet',
    index: '02',
    category: 'corporate',
    categoryLabel: {
      pt: 'Intranet & Self-Hosting · 2 Telas Reais',
      en: 'Intranet & Self-Hosting · 2 Live Screens',
    },
    year: '2025 – 2026',
    role: {
      pt: 'Idealização, Full Stack & Automação TI',
      en: 'Product Design, Full Stack & IT Automation',
    },
    title: {
      pt: 'Portal Corporativo Intranet & Abertura de Chamados TI via WhatsApp',
      en: 'Corporate Intranet Hub & WhatsApp-Integrated IT Helpdesk',
    },
    summary: {
      pt: 'Ponto de entrada único para toda a operação interna: integra sistemas proprietários, catálogo de ramais, ferramentas self-hosted (iLovePDF local sem custo de assinatura) e abertura de chamados de TI notificados no WhatsApp.',
      en: 'Single daily launchpad for internal teams integrating proprietary portals, extension directory, zero-cost self-hosted utilities (local iLovePDF), and direct WhatsApp IT ticket notifications.',
    },
    problem: {
      pt: 'Colaboradores perdiam tempo buscando links dispersos, dependiam de limites pagos de ferramentas online de PDF e abriam pedidos de suporte sem contexto mínimo ou prints do erro.',
      en: 'Employees struggled with scattered bookmarks, hit paywalls on online PDF tools, and sent unstructured support requests lacking department, extension, or screenshots.',
    },
    solution: {
      pt: 'Portal web leve e responsivo com widgets de clima local e relógio, atalhos padronizados para sistemas internos e governamentais (e-CAC, NFS-e, WebSOC) e modal estruturado de chamados com anexo de print e disparo para o WhatsApp da TI.',
      en: 'Fast, responsive corporate startpage combining weather/clock widgets, curated internal & regulatory shortcuts, and a structured support modal with screenshot uploads routed straight to IT WhatsApp.',
    },
    impact: [
      {
        pt: 'Eliminou custos de assinaturas externas de edição de PDF com instância local self-hosted.',
        en: 'Eliminated recurring third-party PDF subscriptions via a local self-hosted utility.',
      },
      {
        pt: 'Padronizou chamados de suporte com nome, setor/ramal, descrição e print anexo na primeira mensagem.',
        en: 'Standardized IT tickets with requester, department/extension, problem description, and screenshot upfront.',
      },
    ],
    repositories: ['intranet-corporativa', 'docker-selfhost-stack'],
    stack: [
      'HTML5 / CSS3',
      'JavaScript ES6+',
      'PHP',
      'WhatsApp Integration',
      'Docker Self-Hosting',
      'Oracle Cloud / Local Server',
    ],
    mediaType: 'screenshots',
    screenshots: [
      {
        id: 'intra-hub',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.10.14_063d8c87.png',
        module: {
          pt: 'Hub Central de Sistemas',
          en: 'Central Systems Hub',
        },
        caption: {
          pt: 'Painel unificado reunindo Controle Interno, Controle de Processos, Ramais, Consulta de Pagamentos, iLovePDF Local, Envio de Documentos e atalhos essenciais.',
          en: 'Unified hub connecting Internal Control, Process Tracking, Directory, Payment Lookup, local iLovePDF, Document Dispatch, and key external tools.',
        },
        alt: {
          pt: 'Dashboard da Intranet Corporativa com cartões de sistemas internos e grade de atalhos',
          en: 'Corporate Intranet dashboard displaying internal app cards and shortcut grid',
        },
      },
      {
        id: 'intra-chamado',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.12.20_5457b82d.png',
        module: {
          pt: 'Abertura de Chamado TI',
          en: 'IT Ticket Modal',
        },
        caption: {
          pt: 'Formulário guiado que coleta nome, setor/ramal, descrição do incidente e print opcional, notificando a equipe de suporte diretamente no WhatsApp.',
          en: 'Guided support modal capturing requester name, department/extension, issue details, and optional screenshot, notifying IT straight on WhatsApp.',
        },
        alt: {
          pt: 'Modal Abrir Chamado para a TI com campos de nome, setor, descrição e anexo de print',
          en: 'Open IT Support Ticket modal with name, department, description, and screenshot attachment',
        },
      },
    ],
  },
  {
    id: 'ecossistema-holerites',
    index: '03',
    category: 'mobile-aws',
    categoryLabel: {
      pt: 'Web + Apps Android/iOS + AWS · Tela Real & Fluxo',
      en: 'Web + Android/iOS + AWS · Live Screen & Flow',
    },
    year: '2024 – 2026',
    role: {
      pt: 'Tech Lead, Backend AWS & Mobile',
      en: 'Tech Lead, AWS Backend & Mobile',
    },
    title: {
      pt: 'Ecossistema de Holerites e Documentos Trabalhistas (Web + Apps)',
      en: 'Payroll & Labor Documents Ecosystem (Web + Android/iOS Apps)',
    },
    summary: {
      pt: 'Plataforma completa em produção na AWS para distribuir holerites, 13º, férias, rescisões e informes a colaboradores externos via aplicativos híbridos (Agility e PHRH) com biometria nativa e geolocalização.',
      en: 'Production AWS platform distributing payslips, vacation notices, tax forms, and severance documents to field employees through native-biometric Ionic/Capacitor mobile apps (Agility & PHRH).',
    },
    problem: {
      pt: 'O RH precisava dividir manualmente arquivos PDF de até 200 páginas do sistema contábil IOB e distribuir contracheques impressos ou por canais informais sem comprovação de ciência.',
      en: 'HR manually split 200-page payroll PDFs exported from accounting software and distributed payslips without secure delivery proof or mobile access.',
    },
    solution: {
      pt: 'Motor em PHP que lê o PDF único do IOB (PdfParser + FPDI + TCPDF), separa e carimba individualmente cada documento no AWS S3, e disponibiliza nos apps Ionic 8 + Vue 3 + Capacitor 8 com biometria e registro de geolocalização.',
      en: 'PHP processing engine parsing unified IOB PDFs (PdfParser + FPDI + TCPDF), storing individual stamped files in AWS S3, and delivering them to Ionic 8 + Vue 3 + Capacitor 8 apps with biometric lock and geolocation audit.',
    },
    impact: [
      {
        pt: 'Upload de 1 único arquivo PDF de 200+ páginas com roteamento automático por funcionário.',
        en: 'Single upload of 200+ page payroll PDFs with automated per-employee routing.',
      },
      {
        pt: 'Infraestrutura desacoplada na AWS (EC2 + RDS MySQL + S3) com testes PHPUnit, Vitest e Cypress.',
        en: 'Decoupled AWS stack (EC2 + RDS MySQL + S3) backed by PHPUnit, Vitest, and Cypress tests.',
      },
      {
        pt: 'Apps publicados na Google Play e compilados para iOS via Xcode com biometria nativa.',
        en: 'Apps published to Google Play and compiled for iOS via Xcode with native biometrics.',
      },
    ],
    repositories: ['projetoholerite', 'agilityapp', 'phrhapp'],
    stack: [
      'PHP',
      'Adianti',
      'AWS EC2 / RDS / S3',
      'FPDI & TCPDF',
      'Ionic 8',
      'Vue 3',
      'Capacitor 8',
      'Biometria & GPS',
    ],
    mediaType: 'hybrid',
    screenshots: [
      {
        id: 'holerite-upload',
        src: '/assets/aistudio/Captura_de_Tela_2026-12-14_a_s_16.11.17_b4180ecf.png',
        module: {
          pt: 'Processamento de PDF Único IOB',
          en: 'Unified IOB PDF Processor',
        },
        caption: {
          pt: 'Envio direto do PDF consolidado do IOB Gestão Contábil — o motor identifica e separa automaticamente holerites, 13º, férias, rescisões e informes de rendimentos.',
          en: 'Direct upload of consolidated IOB accounting PDFs — the engine automatically parses and splits payslips, 13th salary, vacation, severance, and annual tax statements.',
        },
        alt: {
          pt: 'Tela Carregar Documentos do portal de holerites explicando separação automática de PDF único IOB',
          en: 'Upload Documents screen detailing automated splitting of unified IOB payroll PDFs',
        },
      },
    ],
    diagramTitle: {
      pt: 'Pipeline PDF → AWS → Apps Mobile',
      en: 'PDF → AWS → Mobile Apps Pipeline',
    },
    diagramSubtitle: {
      pt: 'Fluxo automatizado do fechamento contábil até a ciência autenticada no celular',
      en: 'Automated flow from accounting export to authenticated mobile receipt',
    },
    diagramNodes: [
      {
        id: 'hol-1',
        step: '01',
        title: { pt: 'Upload PDF Único IOB', en: 'Unified IOB PDF Upload' },
        subtitle: { pt: 'Portal Web RH', en: 'HR Web Portal' },
        layer: { pt: 'Ingestão', en: 'Ingestion' },
        detail: {
          pt: 'O RH envia um único PDF multipáginas contendo holerites, 13º, férias, rescisões e informes de rendimentos sem uso prévio de ferramentas manuais.',
          en: 'HR uploads one consolidated multi-page PDF with payslips, bonuses, vacation, severance, and tax forms without manual pre-splitting.',
        },
        technologies: ['PHP', 'Adianti', 'Multipart Upload'],
      },
      {
        id: 'hol-2',
        step: '02',
        title: { pt: 'Leitura e Separação', en: 'Parsing & Splitting' },
        subtitle: { pt: 'Motor de Documentos', en: 'Document Engine' },
        layer: { pt: 'Processamento', en: 'Processing' },
        detail: {
          pt: 'Extração de texto por página com smalot/pdfparser para identificação do colaborador e recorte/carimbo individual via FPDI e TCPDF.',
          en: 'Per-page text extraction using smalot/pdfparser to match each employee, followed by individual PDF splitting and stamping via FPDI and TCPDF.',
        },
        technologies: ['smalot/pdfparser', 'FPDI', 'TCPDF', 'PHPUnit'],
      },
      {
        id: 'hol-3',
        step: '03',
        title: { pt: 'Cloud AWS Produção', en: 'AWS Production Cloud' },
        subtitle: { pt: 'EC2 · RDS · S3', en: 'EC2 · RDS · S3' },
        layer: { pt: 'Infraestrutura', en: 'Infrastructure' },
        detail: {
          pt: 'Armazenamento seguro dos PDFs individuais em bucket AWS S3 via aws-sdk-php, metadados em RDS MySQL e API REST autenticada via JWT em EC2.',
          en: 'Individual PDFs stored in AWS S3 via aws-sdk-php, structured metadata in RDS MySQL, and JWT-authenticated REST API hosted on EC2.',
        },
        technologies: ['AWS S3', 'AWS RDS', 'AWS EC2', 'JWT'],
      },
      {
        id: 'hol-4',
        step: '04',
        title: { pt: 'Apps Agility & PHRH', en: 'Agility & PHRH Apps' },
        subtitle: { pt: 'Android & iOS', en: 'Android & iOS' },
        layer: { pt: 'Mobile', en: 'Mobile' },
        detail: {
          pt: 'Colaboradores acessam documentos com biometria nativa e registram ciência com captura guiada de geolocalização e trilha de auditoria.',
          en: 'Employees unlock documents with native biometrics and confirm receipt with guided geolocation capture and audit logging.',
        },
        technologies: ['Ionic 8', 'Vue 3', 'Capacitor 8', 'Biometrics', 'Geolocation'],
      },
    ],
  },
  {
    id: 'captura-documentos-ia',
    index: '04',
    category: 'ai',
    categoryLabel: {
      pt: 'IA Aplicada & API REST · Diagrama Interativo',
      en: 'Applied AI & REST API · Interactive Diagram',
    },
    year: '2025 – 2026',
    role: {
      pt: 'Arquitetura, API REST, IA & Frontend',
      en: 'Architecture, REST API, AI & Frontend',
    },
    title: {
      pt: 'Ecossistema de Captura e Validação de Documentos com IA (Onboarding)',
      en: 'AI-Powered Document Capture & Validation Ecosystem (Onboarding)',
    },
    summary: {
      pt: 'Plataforma completa em 3 aplicações (API REST OpenAPI, Web App Público Mobile-First em Vue 3 e Portal Administrativo em Angular 21) usando Google Gemini 2.5 Flash Lite para validar nitidez e extrair dados via OCR em tempo real.',
      en: 'Three-part onboarding platform (OpenAPI REST Backend, Vue 3 Mobile-First Web App, and Angular 21 Admin Portal) using Google Gemini 2.5 Flash Lite for real-time image quality checks and structured OCR extraction.',
    },
    problem: {
      pt: 'Candidatos enviavam fotos borradas ou incorretas de RG, CPF e CNH por WhatsApp/e-mail, obrigando a equipe de RH a cobrar reenvios e digitar todos os dados cadastrais manualmente.',
      en: 'Candidates sent blurry or mismatched ID photos via WhatsApp/email, forcing HR staff into repetitive follow-ups and error-prone manual data entry.',
    },
    solution: {
      pt: 'Fluxo mobile sem login protegido por token temporário + máquina de estados finitos: cada foto passa pela IA antes do envio final; imagens ruins são recusadas na hora e aprovadas retornam JSON estruturado direto para o AWS S3 e webhooks.',
      en: 'Passwordless mobile flow secured by expiring tokens and a finite state machine: each photo is evaluated by AI before submission; poor shots get instant guidance while approved docs return structured JSON saved to AWS S3 with async webhooks.',
    },
    impact: [
      {
        pt: 'Validação de nitidez, enquadramento e tipo documental antes mesmo do upload definitivo.',
        en: 'Real-time sharpness, framing, and document-type verification prior to final upload.',
      },
      {
        pt: 'Segurança em duas camadas: Gateway Basic/JWT + isolamento por api_key e tokens temporários.',
        en: 'Two-layer security combining Basic/JWT gateway auth, tenant api_key isolation, and expiring tokens.',
      },
      {
        pt: 'API REST integralmente documentada em OpenAPI 3.0 / Swagger com histórico de Webhooks.',
        en: 'Fully documented OpenAPI 3.0 / Swagger REST API with asynchronous Webhook audit history.',
      },
    ],
    repositories: [
      'capturaDocumentos',
      'capturaDocumentosPublic',
      'capturaDocumentosFront',
    ],
    stack: [
      'Google Gemini 2.5 Flash Lite',
      'PHP 8.4',
      'Vue 3 + Pinia',
      'Angular 21',
      'TypeScript',
      'OpenAPI 3.0',
      'AWS S3',
      'Webhooks',
    ],
    mediaType: 'diagram',
    diagramTitle: {
      pt: 'Arquitetura do Pipeline de Onboarding com IA',
      en: 'AI Document Onboarding Architecture Pipeline',
    },
    diagramSubtitle: {
      pt: 'Da câmera traseira do candidato ao JSON extraído no AWS S3 e portal Angular',
      en: 'From candidate mobile camera to extracted JSON in AWS S3 and Angular portal',
    },
    diagramNodes: [
      {
        id: 'ai-1',
        step: '01',
        title: { pt: 'Captura Mobile Vue 3', en: 'Vue 3 Mobile Capture' },
        subtitle: { pt: 'B2C sem login', en: 'Passwordless B2C' },
        layer: { pt: 'Frontend Público', en: 'Public Frontend' },
        detail: {
          pt: 'Acesso via link com token temporário expirável, captura pela câmera traseira (capture="environment") e máquina de estados rigorosa controlada com Pinia.',
          en: 'Accessed through expiring token links, triggering rear-camera capture (capture="environment") under a strict Pinia-managed finite state machine.',
        },
        technologies: ['Vue 3', 'TypeScript', 'Pinia', 'Vite', 'Axios'],
      },
      {
        id: 'ai-2',
        step: '02',
        title: { pt: 'Validação & OCR com IA', en: 'AI Validation & OCR' },
        subtitle: { pt: 'Gemini 2.5 Flash Lite', en: 'Gemini 2.5 Flash Lite' },
        layer: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' },
        detail: {
          pt: 'Avalia nitidez, enquadramento e autenticidade do tipo solicitado (RG, CPF, CNH, Comprovante). Recusa fotos ilegíveis na hora ou retorna os campos estruturados em JSON.',
          en: 'Evaluates sharpness, framing, and expected document type (ID, driver license, proof of address). Rejects unreadable photos immediately or returns structured JSON fields.',
        },
        technologies: ['Gemini 2.5 Flash Lite', 'Visual Validation', 'Structured JSON OCR'],
      },
      {
        id: 'ai-3',
        step: '03',
        title: { pt: 'API REST & OpenAPI 3.0', en: 'REST API & OpenAPI 3.0' },
        subtitle: { pt: 'PHP 8.4 · MySQL 8.4', en: 'PHP 8.4 · MySQL 8.4' },
        layer: { pt: 'Backend Core', en: 'Backend Core' },
        detail: {
          pt: 'Recebe lotes via multipart/form-data com segurança em duas camadas (JWT/Basic + api_key), gerencia CollectionRequests e dispara Webhooks assíncronos.',
          en: 'Ingests multipart/form-data batches under two-layer auth (JWT/Basic + api_key), manages CollectionRequests, and emits asynchronous Webhooks.',
        },
        technologies: ['PHP 8.4', 'Adianti', 'MySQL 8.4', 'Swagger / OpenAPI 3.0', 'JWT'],
      },
      {
        id: 'ai-4',
        step: '04',
        title: { pt: 'AWS S3 & Portal Angular', en: 'AWS S3 & Angular Portal' },
        subtitle: { pt: 'Storage & Gestão', en: 'Storage & Admin' },
        layer: { pt: 'Cloud & Admin', en: 'Cloud & Admin' },
        detail: {
          pt: 'Documentos armazenados com integridade no AWS S3 via aws-sdk-php enquanto o portal em Angular 21 permite auditar processos, empresas parceiras e entregas de webhooks.',
          en: 'Files stored securely in AWS S3 via aws-sdk-php while the Angular 21 admin portal tracks partner companies, holder processes, and webhook deliveries.',
        },
        technologies: ['AWS S3', 'Angular 21', 'RxJS', 'Vitest', 'Docker'],
      },
    ],
  },
  {
    id: 'ponto-eletronico-saas',
    index: '05',
    category: 'saas',
    categoryLabel: {
      pt: 'Liderança Técnica & SaaS Multi-Tenant · Diagrama Interativo',
      en: 'Tech Lead & Multi-Tenant SaaS · Interactive Diagram',
    },
    year: '2024 – 2026',
    role: {
      pt: 'Tech Lead & Arquiteto SaaS',
      en: 'Tech Lead & SaaS Architect',
    },
    title: {
      pt: 'Controle de Ponto Eletrônico: Produção Atual à Nova Geração SaaS',
      en: 'Electronic Time-Tracking: Production System to Multi-Tenant SaaS',
    },
    summary: {
      pt: 'Evolução arquitetural em três frentes — da sustentação do sistema produtivo com REPs biométricos (PHP/Adianti) à especificação legal (Portaria 671/MTE) e construção da nova plataforma SaaS containerizada em Laravel 11 + Vue 3.',
      en: 'Three-stage architectural evolution — from leading the live biometric REP production platform (PHP/Adianti) to labor compliance specification (Portaria 671/MTE) and engineering a new multi-tenant Laravel 11 + Vue 3 SaaS.',
    },
    problem: {
      pt: 'Empresas de terceirização e facilities lidam com escalas complexas (12x36, jornadas noturnas que cruzam meia-noite e múltiplos contratos/postos), exigindo imutabilidade legal e alta escalabilidade.',
      en: 'Outsourcing and facilities firms manage complex shifts (12x36, overnight shifts crossing midnight, multi-contract allocations) requiring strict legal immutability and multi-tenant scale.',
    },
    solution: {
      pt: 'Separação rigorosa entre marcação bruta imutável, tratamento auditável e motor de cálculo incremental — implementada em uma topologia moderna de 8 containers Docker com filas assíncronas em Redis 7.',
      en: 'Strict architectural separation of immutable raw punches, auditable adjustments, and an incremental calculation engine — engineered on an 8-container Docker topology with Redis 7 queues.',
    },
    impact: [
      {
        pt: 'Comunicação com REPs biométricos, espelho de ponto, histórico salarial e relatórios PDF/Excel.',
        en: 'Biometric REP integration, timesheets, compensation history, and automated PDF/Excel reports.',
      },
      {
        pt: 'Modelagem multi-tenant alinhada à Portaria 671/MTE com fechamento mensal auditável.',
        en: 'Multi-tenant relational schema aligned with Portaria 671/MTE and auditable monthly close.',
      },
      {
        pt: 'Stack Docker de 8 serviços (Nginx, PHP 8.3 FPM, MySQL 8, Redis 7, Queue Worker, Scheduler, Vite, MailHog).',
        en: '8-service Docker stack (Nginx, PHP 8.3 FPM, MySQL 8, Redis 7, Queue Worker, Scheduler, Vite, MailHog).',
      },
    ],
    repositories: [
      'projetoPontoV2',
      'SoftwarePontoEletronico',
      'SoftwarePontoCompleto',
    ],
    stack: [
      'Laravel 11',
      'PHP 8.2 / 8.3',
      'Vue 3 + Tailwind',
      'Adianti 8.2',
      'MySQL 8',
      'Redis 7',
      'Docker (8 serviços)',
      'GitHub Actions',
    ],
    mediaType: 'diagram',
    diagramTitle: {
      pt: 'Evolução Arquitetural: Operação → SaaS Multi-Tenant',
      en: 'Architectural Evolution: Production → Multi-Tenant SaaS',
    },
    diagramSubtitle: {
      pt: 'Topologia de 8 containers e motor trabalhista orientado a eventos',
      en: '8-container topology and event-driven labor calculation engine',
    },
    diagramNodes: [
      {
        id: 'pt-1',
        step: '01',
        title: { pt: 'Coleta & REPs Biométricos', en: 'Collection & Biometric REPs' },
        subtitle: { pt: 'Marcação Bruta Imutável', en: 'Immutable Raw Punches' },
        layer: { pt: 'Entrada Legal', en: 'Compliance Layer' },
        detail: {
          pt: 'Integração com relógios biométricos (REPs) e dispositivos Android (reconhecimento facial/API REST), gravando registros originais imutáveis conforme Portaria 671/MTE.',
          en: 'Integrates biometric time clocks (REPs) and Android facial-recognition endpoints, persisting immutable raw records compliant with Portaria 671/MTE.',
        },
        technologies: ['REPs Biométricos', 'API REST JWT', 'Android Facial / CameraX'],
      },
      {
        id: 'pt-2',
        step: '02',
        title: { pt: 'Gateway Nginx + Laravel 11', en: 'Nginx + Laravel 11 API' },
        subtitle: { pt: 'Sanctum & Spatie RBAC', en: 'Sanctum & Spatie RBAC' },
        layer: { pt: 'Backend Multi-Tenant', en: 'Multi-Tenant Backend' },
        detail: {
          pt: 'API desacoplada com isolamento multi-empresa, controle fino de permissões (Spatie Permission) e auditoria completa de justificativas e tratamentos.',
          en: 'Decoupled API with multi-tenant isolation, fine-grained role permissions (Spatie Permission), and full audit trail for punch adjustments.',
        },
        technologies: ['Nginx', 'PHP 8.3 FPM', 'Laravel 11', 'Sanctum', 'Spatie'],
      },
      {
        id: 'pt-3',
        step: '03',
        title: { pt: 'Redis 7 + Workers', en: 'Redis 7 + Workers' },
        subtitle: { pt: 'Motor de Cálculo & Cron', en: 'Calculation Engine & Cron' },
        layer: { pt: 'Assíncrono', en: 'Async Processing' },
        detail: {
          pt: 'Queue Workers e Scheduler em containers dedicados processam escalas 12x36, adicionais noturnos que atravessam meia-noite e fechamentos mensais sem travar a interface.',
          en: 'Dedicated Queue Worker and Scheduler containers calculate 12x36 schedules, overnight shifts crossing midnight, and monthly closings asynchronously.',
        },
        technologies: ['Redis 7', 'Laravel Queues', 'Scheduler', 'MySQL 8'],
      },
      {
        id: 'pt-4',
        step: '04',
        title: { pt: 'SPA Vue 3 + CI/CD', en: 'Vue 3 SPA + CI/CD' },
        subtitle: { pt: 'Pinia · Tailwind · Actions', en: 'Pinia · Tailwind · Actions' },
        layer: { pt: 'Frontend & Delivery', en: 'Frontend & Delivery' },
        detail: {
          pt: 'Interface moderna em Vue 3 + Vite + Tailwind para espelhos de ponto e dashboards de RH, acompanhada de script automatizado de provisionamento e pipelines GitHub Actions.',
          en: 'Modern Vue 3 + Vite + Tailwind interface for timesheets and HR dashboards, paired with automated install scripts and GitHub Actions deployments.',
        },
        technologies: ['Vue 3', 'Pinia', 'Tailwind CSS', 'Vite', 'GitHub Actions'],
      },
    ],
  },
  {
    id: 'consulta-sige',
    index: '06',
    category: 'corporate',
    categoryLabel: {
      pt: 'Integração com Legado Financeiro · Diagrama Interativo',
      en: 'Legacy Financial Integration · Interactive Diagram',
    },
    year: '2024 – 2025',
    role: {
      pt: 'Engenharia de Integração & SQL',
      en: 'Integration Engineering & SQL',
    },
    title: {
      pt: 'Camada Web de Consulta sobre Sistema Legado Financeiro (ConsultaSige)',
      en: 'Modern Web Query Layer over Legacy Financial Database (ConsultaSige)',
    },
    summary: {
      pt: 'Aplicação web segura e containerizada criada para modernizar a consulta de dados cadastrais, bancários e histórico de repasses no banco legado financeiro (sigepag), sem expor o software legado diretamente aos operadores.',
      en: 'Containerized web query portal modernizing lookup of payroll, banking, and payment history from a legacy financial database (sigepag) without exposing the legacy system directly to staff.',
    },
    problem: {
      pt: 'Equipes internas dependiam de acesso direto ao sistema financeiro legado para conferir repasses e dados bancários de colaboradores, gerando risco operacional e lentidão no atendimento.',
      en: 'Internal teams needed direct access to a legacy financial ERP to verify employee transfers and bank details, creating operational risk and slow turnarounds.',
    },
    solution: {
      pt: 'Camada web somente leitura com busca unificada por nome ou CPF, isolamento de visualização por empresa via subqueries SQL otimizadas, logs de auditoria e emissão de comprovantes em PDF.',
      en: 'Read-safe web layer providing unified name/CPF search, company-scoped SQL subquery filtering, access audit logs, and on-demand PDF payment reports.',
    },
    impact: [
      {
        pt: 'Acesso controlado por usuários e grupos com rastreabilidade completa de consultas.',
        en: 'Role-based user and group access controls with full query audit trails.',
      },
      {
        pt: 'Geração instantânea de relatórios de pagamentos em PDF via DOMPDF/FPDF.',
        en: 'Instant generation of formatted payment reports in PDF via DOMPDF/FPDF.',
      },
    ],
    repositories: ['ConsultaSige'],
    stack: ['PHP', 'Adianti Framework', 'SQL Server / MySQL 8.0', 'DOMPDF', 'Docker Compose'],
    mediaType: 'diagram',
    diagramTitle: {
      pt: 'Isolamento Seguro sobre Base Financeira Legada',
      en: 'Secure Isolation Layer over Legacy Financial DB',
    },
    diagramSubtitle: {
      pt: 'Modernização de consultas sem risco de alteração na base original',
      en: 'Read-optimized lookup layer protecting the legacy production database',
    },
    diagramNodes: [
      {
        id: 'sg-1',
        step: '01',
        title: { pt: 'Portal Autenticado', en: 'Authenticated Portal' },
        subtitle: { pt: 'Grupos & Auditoria', en: 'Groups & Audit' },
        layer: { pt: 'Controle de Acesso', en: 'Access Control' },
        detail: {
          pt: 'Operadores acessam pelo navegador com autenticação por usuário e perfil, registrando logs completos de quem consultou cada colaborador.',
          en: 'Staff sign in via browser with role-based permissions, automatically recording audit logs for every employee lookup.',
        },
        technologies: ['PHP', 'Adianti Auth', 'Audit Logs'],
      },
      {
        id: 'sg-2',
        step: '02',
        title: { pt: 'Motor de Busca SQL', en: 'SQL Query Engine' },
        subtitle: { pt: 'Subqueries por Empresa', en: 'Company-Scoped SQL' },
        layer: { pt: 'Regra de Negócio', en: 'Business Rules' },
        detail: {
          pt: 'Busca unificada por nome ou CPF com paginação otimizada e restrição automática de empresas permitidas via subqueries SQL.',
          en: 'Unified search by name or national ID (CPF) with fast pagination and automatic tenant restriction through SQL subqueries.',
        },
        technologies: ['SQL', 'MySQL 8.0', 'SQL Server', 'Query Optimization'],
      },
      {
        id: 'sg-3',
        step: '03',
        title: { pt: 'Base Legada sigepag', en: 'Legacy sigepag DB' },
        subtitle: { pt: 'Integração Controlada', en: 'Controlled Integration' },
        layer: { pt: 'Dados Legados', en: 'Legacy Data' },
        detail: {
          pt: 'Leitura direta e segura de dados cadastrais, contas bancárias e histórico de repasses sem necessidade de instalar ou expor o cliente legado.',
          en: 'Safe read integration with employee records, bank accounts, and transfer history without installing or exposing legacy client software.',
        },
        technologies: ['sigepag', 'Read-Safe Integration', 'Docker Compose'],
      },
      {
        id: 'sg-4',
        step: '04',
        title: { pt: 'Relatórios em PDF', en: 'PDF Statements' },
        subtitle: { pt: 'DOMPDF · FPDF', en: 'DOMPDF · FPDF' },
        layer: { pt: 'Exportação', en: 'Export' },
        detail: {
          pt: 'Emissão imediata de demonstrativos de pagamentos padronizados em PDF para conferência financeira e atendimento ao colaborador.',
          en: 'One-click generation of standardized PDF payment statements for financial reconciliation and employee support.',
        },
        technologies: ['DOMPDF', 'FPDF'],
      },
    ],
  },
];
