import type { Lang } from '../types/portfolio';

export const PROFILE_LINKS = {
  email: 'deixeseurecado@gmail.com',
  phoneDisplay: '+55 41 98879-6712',
  whatsappNumber: '5541988796712',
  github: 'https://github.com/edutronicos',
  linkedin: 'https://www.linkedin.com/in/edutronicos/',
  cvPdf: '/assets/aistudio/Curriculo__EduardoGuimaraes_fb131062.pdf',
  location: 'Curitiba, PR — Brasil',
} as const;

export const UI_COPY: Record<
  Lang,
  {
    nav: {
      projects: string;
      cloud: string;
      skills: string;
      experience: string;
      contact: string;
      downloadCv: string;
      openMenu: string;
      closeMenu: string;
    };
    controls: {
      themeLight: string;
      themeDark: string;
      themeLabel: string;
      languageLabel: string;
    };
    hero: {
      kicker: string;
      headline: string;
      lead: string;
      ctaProjects: string;
      ctaCv: string;
      previewCaption: string;
      expandScreen: string;
      metrics: { value: string; label: string; context: string }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: {
        all: string;
        corporate: string;
        ai: string;
        'mobile-aws': string;
        saas: string;
      };
      viewScreenshots: string;
      viewArchitecture: string;
      problemLabel: string;
      solutionLabel: string;
      impactLabel: string;
      reposLabel: string;
      stackLabel: string;
      inspectDiagramHint: string;
      openFullscreen: string;
      screenCount: string;
      diagramLayerLabel: string;
    };
    cloud: {
      eyebrow: string;
      title: string;
      subtitle: string;
      finopsTitle: string;
      topologyTitle: string;
      servicesTitle: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      subtitle: string;
      differentiatorsTitle: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      subtitle: string;
      outcomesLabel: string;
      educationTitle: string;
      certificationsTitle: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      directChannels: string;
      copyEmail: string;
      copiedEmail: string;
      whatsappDirect: string;
      downloadCv: string;
      formTitle: string;
      formSubtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: string[];
      messageLabel: string;
      messagePlaceholder: string;
      sendEmail: string;
      sendWhatsapp: string;
      validationName: string;
      validationEmail: string;
      validationMessage: string;
      readyBannerTitle: string;
      readyBannerText: string;
      copyFormatted: string;
      copiedFormatted: string;
      resetForm: string;
    };
    lightbox: {
      close: string;
      previous: string;
      next: string;
      keyboardHint: string;
    };
    footer: {
      rights: string;
      builtFor: string;
      backToTop: string;
    };
  }
> = {
  pt: {
    nav: {
      projects: 'Projetos',
      cloud: 'Cloud',
      skills: 'Competências',
      experience: 'Experiência',
      contact: 'Contato',
      downloadCv: 'Baixar CV',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
    },
    controls: {
      themeLight: 'Claro',
      themeDark: 'Escuro',
      themeLabel: 'Alternar tema',
      languageLabel: 'Idioma',
    },
    hero: {
      kicker: 'Desenvolvedor Full Stack · Tech Lead · Cloud & Infraestrutura · Curitiba, PR',
      headline: 'Sistemas corporativos ponta a ponta, do servidor local à nuvem.',
      lead: 'Mais de 13 anos em tecnologia atuando entre desenvolvimento Full Stack (PHP, Laravel, Adianti, Vue.js), aplicativos móveis, arquitetura de bancos de dados e infraestrutura multi-cloud em AWS e Oracle Cloud.',
      ctaProjects: 'Explorar Projetos',
      ctaCv: 'Currículo em PDF',
      previewCaption: 'Telas reais em produção',
      expandScreen: 'Ampliar tela',
      metrics: [
        {
          value: '13+',
          label: 'Anos de experiência em TI',
          context: 'Infraestrutura, ERP e desenvolvimento Full Stack',
        },
        {
          value: '7',
          label: 'Sistemas web em produção',
          context: 'Arquitetura, APIs REST e sustentação contínua',
        },
        {
          value: '7',
          label: 'Aplicativos publicados',
          context: 'Android (Google Play) e compilação iOS (Xcode)',
        },
        {
          value: 'AWS + OCI',
          label: 'Operação Multi-Cloud & FinOps',
          context: 'EC2, RDS, S3, IAM, VPS ARM e containers Docker',
        },
      ],
    },
    projects: {
      eyebrow: 'Cases em Produção',
      title: 'Projetos que substituem processos manuais por software auditável',
      subtitle:
        'Inspecione capturas reais dos sistemas internos em operação e navegue pelos diagramas técnicos dos ecossistemas de IA, Mobile e Ponto Eletrônico.',
      filters: {
        all: 'Todos os cases',
        corporate: 'Sistemas Corporativos',
        ai: 'IA & Web',
        'mobile-aws': 'Mobile & AWS',
        saas: 'Arquitetura SaaS',
      },
      viewScreenshots: 'Telas Reais',
      viewArchitecture: 'Fluxo Técnico',
      problemLabel: 'Problema operacional',
      solutionLabel: 'Solução arquitetada',
      impactLabel: 'Resultados práticos',
      reposLabel: 'Repositórios',
      stackLabel: 'Stack principal',
      inspectDiagramHint: 'Clique em qualquer etapa para inspecionar a arquitetura',
      openFullscreen: 'Ampliar em tela cheia',
      screenCount: 'telas reais',
      diagramLayerLabel: 'Camada selecionada',
    },
    cloud: {
      eyebrow: 'Cloud, DevOps & FinOps',
      title: 'Infraestrutura desenhada para disponibilidade e redução real de custos',
      subtitle:
        'Experiência prática administrando produção na AWS, consolidando cargas em Oracle Cloud ARM e padronizando deploys com Docker Compose e CI/CD.',
      finopsTitle: 'Impacto em custos e governança',
      topologyTitle: 'Fluxo de operação e rede',
      servicesTitle: 'Serviços e práticas em produção',
    },
    skills: {
      eyebrow: 'Competências Técnicas',
      title: 'Domínio multidisciplinar de código, dados e infraestrutura',
      subtitle:
        'Combinação prática de desenvolvimento backend e frontend, apps híbridos, modelagem relacional, sistemas legados e gestão de ambientes em nuvem.',
      differentiatorsTitle: 'Diferenciais de Engenharia & Liderança',
    },
    experience: {
      eyebrow: 'Trajetória Profissional',
      title: 'Evolução contínua do suporte em campo à liderança técnica',
      subtitle:
        'Histórico consolidado conectando suporte de infraestrutura, implantação de ERPs fiscais e arquitetura de sistemas corporativos.',
      outcomesLabel: 'Principais entregas e melhorias',
      educationTitle: 'Formação Acadêmica',
      certificationsTitle: 'Certificações e Cursos Relevantes',
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos conversar sobre o próximo desafio técnico',
      subtitle:
        'Disponível para oportunidades como Desenvolvedor Full Stack, Tech Lead, Arquitetura de Sistemas ou projetos sob medida em Web, Mobile e Cloud.',
      directChannels: 'Canais diretos',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado',
      whatsappDirect: 'Iniciar conversa no WhatsApp',
      downloadCv: 'Visualizar / Baixar Currículo PDF',
      formTitle: 'Envie uma mensagem estruturada',
      formSubtitle:
        'Preencha os campos abaixo e escolha disparar diretamente pelo seu e-mail ou pelo WhatsApp já preenchido.',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Ex.: Mariana Silva',
      emailLabel: 'Seu e-mail',
      emailPlaceholder: 'nome@empresa.com',
      topicLabel: 'Assunto',
      topics: [
        'Oportunidade CLT / PJ (Full Stack ou Tech Lead)',
        'Consultoria em Arquitetura ou Cloud (AWS / OCI)',
        'Desenvolvimento de Sistema ou Aplicativo',
        'Outro assunto',
      ],
      messageLabel: 'Mensagem',
      messagePlaceholder:
        'Conte brevemente sobre a vaga, projeto ou desafio técnico...',
      sendEmail: 'Enviar por E-mail',
      sendWhatsapp: 'Enviar pelo WhatsApp',
      validationName: 'Informe seu nome para identificação.',
      validationEmail: 'Informe um endereço de e-mail válido.',
      validationMessage: 'Escreva uma breve mensagem (mínimo de 10 caracteres).',
      readyBannerTitle: 'Mensagem pronta para envio',
      readyBannerText:
        'Se o aplicativo externo não abriu automaticamente, copie o texto formatado abaixo ou utilize o link direto.',
      copyFormatted: 'Copiar mensagem',
      copiedFormatted: 'Mensagem copiada',
      resetForm: 'Limpar formulário',
    },
    lightbox: {
      close: 'Fechar visualização',
      previous: 'Tela anterior',
      next: 'Próxima tela',
      keyboardHint: 'Use as setas do teclado para navegar · ESC para fechar',
    },
    footer: {
      rights: 'Douglas Eduardo Guimarães Pereira',
      builtFor: 'Curitiba, PR · Desenvolvedor Full Stack & Referência Técnica em TI',
      backToTop: 'Voltar ao topo',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      cloud: 'Cloud',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
      downloadCv: 'Download CV',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    controls: {
      themeLight: 'Light',
      themeDark: 'Dark',
      themeLabel: 'Toggle theme',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Full Stack Developer · Tech Lead · Cloud & Infrastructure · Curitiba, Brazil',
      headline: 'End-to-end enterprise software, from local servers to the cloud.',
      lead: 'Over 13 years in technology bridging Full Stack engineering (PHP, Laravel, Adianti, Vue.js), hybrid mobile apps, relational databases, and multi-cloud infrastructure across AWS and Oracle Cloud.',
      ctaProjects: 'Explore Projects',
      ctaCv: 'Resume PDF',
      previewCaption: 'Live production screenshots',
      expandScreen: 'Inspect fullscreen',
      metrics: [
        {
          value: '13+',
          label: 'Years in IT & Engineering',
          context: 'Infrastructure, ERP deployments, and Full Stack systems',
        },
        {
          value: '7',
          label: 'Production web systems',
          context: 'Architecture, REST APIs, and ongoing maintenance',
        },
        {
          value: '7',
          label: 'Shipped mobile apps',
          context: 'Android (Google Play) and iOS builds (Xcode)',
        },
        {
          value: 'AWS + OCI',
          label: 'Multi-Cloud & FinOps',
          context: 'EC2, RDS, S3, IAM, ARM VPS, and Docker stacks',
        },
      ],
    },
    projects: {
      eyebrow: 'Production Case Studies',
      title: 'Systems built to replace manual workflows with auditable software',
      subtitle:
        'Inspect real production screenshots of internal platforms alongside interactive architectural diagrams for AI onboarding, mobile apps, and multi-tenant SaaS.',
      filters: {
        all: 'All cases',
        corporate: 'Enterprise Systems',
        ai: 'AI & Web',
        'mobile-aws': 'Mobile & AWS',
        saas: 'SaaS Architecture',
      },
      viewScreenshots: 'Live Screens',
      viewArchitecture: 'Technical Flow',
      problemLabel: 'Operational challenge',
      solutionLabel: 'Architected solution',
      impactLabel: 'Measured outcomes',
      reposLabel: 'Repositories',
      stackLabel: 'Core stack',
      inspectDiagramHint: 'Select any stage to inspect technical details',
      openFullscreen: 'View fullscreen',
      screenCount: 'real screens',
      diagramLayerLabel: 'Selected layer',
    },
    cloud: {
      eyebrow: 'Cloud, DevOps & FinOps',
      title: 'Infrastructure engineered for reliability and practical cost control',
      subtitle:
        'Hands-on production administration on AWS, workload consolidation on Oracle Cloud ARM instances, and reproducible deployments with Docker Compose and CI/CD.',
      finopsTitle: 'Cost & governance impact',
      topologyTitle: 'Runtime & network flow',
      servicesTitle: 'Production services & practices',
    },
    skills: {
      eyebrow: 'Technical Competencies',
      title: 'Cross-disciplinary fluency across code, data, and infrastructure',
      subtitle:
        'Practical depth spanning backend APIs, modern frontend frameworks, hybrid mobile apps, relational modeling, legacy integrations, and cloud environments.',
      differentiatorsTitle: 'Engineering & Leadership Strengths',
    },
    experience: {
      eyebrow: 'Career Timeline',
      title: 'Steady progression from field infrastructure to technical leadership',
      subtitle:
        'Track record spanning corporate IT infrastructure, ERP & fiscal deployments, and end-to-end software architecture.',
      outcomesLabel: 'Key deliverables & improvements',
      educationTitle: 'Academic Background',
      certificationsTitle: 'Relevant Certifications & Training',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let us discuss your next engineering challenge',
      subtitle:
        'Open to Full Stack Engineer, Tech Lead, and Systems Architect roles as well as tailored Web, Mobile, and Cloud consulting.',
      directChannels: 'Direct channels',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      whatsappDirect: 'Chat directly on WhatsApp',
      downloadCv: 'View / Download Resume PDF',
      formTitle: 'Send a structured message',
      formSubtitle:
        'Fill in the details below and choose to dispatch via your email client or pre-filled WhatsApp message.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Sarah Johnson',
      emailLabel: 'Your email',
      emailPlaceholder: 'name@company.com',
      topicLabel: 'Topic',
      topics: [
        'Full-time / Contract Role (Full Stack or Tech Lead)',
        'Architecture or Cloud Consulting (AWS / OCI)',
        'Custom Web or Mobile System',
        'Other inquiry',
      ],
      messageLabel: 'Message',
      messagePlaceholder:
        'Briefly describe the role, project scope, or technical challenge...',
      sendEmail: 'Send via Email',
      sendWhatsapp: 'Send via WhatsApp',
      validationName: 'Please enter your name.',
      validationEmail: 'Please enter a valid email address.',
      validationMessage: 'Please enter a short message (at least 10 characters).',
      readyBannerTitle: 'Message ready to send',
      readyBannerText:
        'If your external app did not open automatically, copy the formatted message below or use the direct links.',
      copyFormatted: 'Copy message',
      copiedFormatted: 'Message copied',
      resetForm: 'Clear form',
    },
    lightbox: {
      close: 'Close viewer',
      previous: 'Previous screen',
      next: 'Next screen',
      keyboardHint: 'Use arrow keys to navigate · ESC to close',
    },
    footer: {
      rights: 'Douglas Eduardo Guimarães Pereira',
      builtFor: 'Curitiba, Brazil · Full Stack Developer & Technical Reference in IT',
      backToTop: 'Back to top',
    },
  },
};
