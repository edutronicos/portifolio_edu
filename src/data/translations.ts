import type { Lang, SkillLevel } from '../types/portfolio';

export const PROFILE_LINKS = {
  displayName: 'Eduardo Guimarães',
  fullName: 'Douglas Eduardo Guimarães Pereira',
  email: 'deixeseurecado@gmail.com',
  phoneDisplay: '+55 41 98879-6712',
  whatsappNumber: '5541988796712',
  linkedin: 'https://www.linkedin.com/in/edutronicos/',
  github: 'https://github.com/edutronicos',
  cvPdf: '/Curriculo-Eduardo-Guimaraes.pdf',
  profilePhoto: '/assets/profile-photo.jpg',
  location: {
    pt: 'Curitiba, PR',
    en: 'Curitiba, PR — Brazil',
  },
} as const;

export const SKILL_LEVEL_LABELS: Record<Lang, Record<SkillLevel, string>> = {
  pt: {
    core: 'Principal',
    practical: 'Experiência prática',
    complementary: 'Complementar',
  },
  en: {
    core: 'Core',
    practical: 'Hands-on',
    complementary: 'Complementary',
  },
};

export const UI_COPY: Record<
  Lang,
  {
    pageTitle: string;
    metaDescription: string;
    nav: {
      projects: string;
      skills: string;
      experience: string;
      contact: string;
      resume: string;
      openMenu: string;
      closeMenu: string;
    };
    controls: {
      themeToDark: string;
      themeToLight: string;
      languageLabel: string;
    };
    hero: {
      roleTitle: string;
      stackLine: string;
      summary: string;
      ctaProjects: string;
      ctaResume: string;
      ctaLinkedin: string;
      photoHint: string;
      metrics: { value: string; label: string }[];
    };
    about: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      pillars: { label: string; text: string }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: {
        all: string;
        'production-web': string;
        integrations: string;
      };
      viewScreenshots: string;
      viewArchitecture: string;
      problemLabel: string;
      solutionLabel: string;
      resultLabel: string;
      stackLabel: string;
      inspectDiagramHint: string;
      openFullscreen: string;
      diagramLayerLabel: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      subtitle: string;
      legendLabel: string;
      infraFootnote: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      subtitle: string;
      resultsLabel: string;
      responsibilitiesLabel: string;
    };
    education: {
      eyebrow: string;
      title: string;
      degreeLabel: string;
      coursesLabel: string;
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
      githubNote: string;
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
      positioning: string;
      backToTop: string;
      resumeLabel: string;
    };
  }
> = {
  pt: {
    pageTitle: 'Eduardo Guimarães — Desenvolvedor Full Stack PHP',
    metaDescription:
      'Desenvolvedor Full Stack PHP em Curitiba, PR. Backend, APIs REST, MySQL, AWS e Vue.js/Ionic. 7 sistemas e 7 apps Android em produção, 7 empresas, 11.295 usuários e 92.232 documentos.',
    nav: {
      projects: 'Projetos',
      skills: 'Competências',
      experience: 'Experiência',
      contact: 'Contato',
      resume: 'Currículo',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    controls: {
      themeToDark: 'Ativar modo escuro',
      themeToLight: 'Ativar modo claro',
      languageLabel: 'Alternar idioma',
    },
    hero: {
      roleTitle: 'Desenvolvedor Full Stack PHP',
      stackLine: 'Backend • APIs REST • MySQL • AWS • Vue.js/Ionic',
      summary:
        'Desenvolvo e sustento sistemas corporativos em produção do levantamento de requisitos à implantação — com 13 anos de trajetória em TI e atuação como desenvolvedor Full Stack desde julho de 2024.',
      ctaProjects: 'Ver projetos',
      ctaResume: 'Baixar currículo',
      ctaLinkedin: 'LinkedIn',
      photoHint: 'Foto profissional',
      metrics: [
        { value: '7', label: 'sistemas em produção' },
        { value: '7', label: 'apps Android' },
        { value: '7', label: 'empresas atendidas' },
        { value: '11.295', label: 'usuários cadastrados' },
        { value: '92.232', label: 'documentos carregados' },
      ],
    },
    about: {
      eyebrow: 'Sobre',
      title: 'Software corporativo alinhado à rotina de quem usa',
      paragraphs: [
        'Sou Eduardo Guimarães, desenvolvedor Full Stack PHP em Curitiba, PR. Minha trajetória soma 13 anos em tecnologia e TI — passando por suporte, infraestrutura e implantação de sistemas ERP até atuar como desenvolvedor Full Stack desde julho de 2024.',
        'Hoje desenvolvo e evoluo 7 sistemas web e 7 aplicativos Android em produção na PH Recursos Humanos. O principal deles é a plataforma de envio de documentos trabalhistas (holerites, rescisões, contratos e avisos de férias), construída em PHP/MySQL com Adianti, aplicação em Amazon EC2, banco em RDS, documentos no S3 e acesso via apps Vue.js/Ionic — atendendo 7 empresas, 11.295 usuários cadastrados e 92.232 documentos carregados.',
        'Meu diferencial é acompanhar todo o ciclo do software: conversar diretamente com usuários e áreas de negócio, levantar requisitos, modelar o banco, desenvolver backend e frontend, implantar e sustentar em produção.',
      ],
      pillars: [
        {
          label: 'Análise de negócio',
          text: 'Levantamento de requisitos, regras de negócio e documentação de fluxos e APIs.',
        },
        {
          label: 'Desenvolvimento em produção',
          text: 'PHP (Adianti), MySQL, APIs REST, SQL Server, Vue.js e aplicativos Android em Ionic.',
        },
        {
          label: 'Implantação e nuvem',
          text: 'Homologação, treinamento de usuários e operação na AWS (EC2, RDS, S3, IAM e Secrets Manager).',
        },
      ],
    },
    projects: {
      eyebrow: 'Projetos em Produção',
      title: 'Sistemas desenvolvidos para resolver gargalos reais de operação',
      subtitle:
        'Cada projeto segue a estrutura problema, solução e resultado, combinando telas reais em produção (com dados pessoais protegidos) e fluxos técnicos.',
      filters: {
        all: 'Todos',
        'production-web': 'Sistemas em produção',
        integrations: 'APIs e legados',
      },
      viewScreenshots: 'Tela real',
      viewArchitecture: 'Arquitetura',
      problemLabel: 'Problema',
      solutionLabel: 'Solução',
      resultLabel: 'Resultado',
      stackLabel: 'Tecnologias',
      inspectDiagramHint: 'Selecione uma etapa para ver os detalhes técnicos',
      openFullscreen: 'Ampliar tela',
      diagramLayerLabel: 'Etapa selecionada',
    },
    skills: {
      eyebrow: 'Competências',
      title: 'Stack técnica e domínio funcional',
      subtitle:
        'Organização clara por área de atuação, separando a stack principal de produção dos conhecimentos práticos e complementares.',
      legendLabel: 'Níveis',
      infraFootnote:
        'Experiência anterior (2012–2023) em suporte técnico, redes e infraestrutura corporativa, hoje aplicada como base para diagnóstico e implantação de sistemas.',
    },
    experience: {
      eyebrow: 'Experiência',
      title: 'Trajetória profissional',
      subtitle:
        'Evolução da base de infraestrutura e implantação de ERP para o desenvolvimento Full Stack PHP de sistemas em produção.',
      resultsLabel: 'Principais resultados',
      responsibilitiesLabel: 'Atuação e responsabilidades',
    },
    education: {
      eyebrow: 'Formação e Cursos',
      title: 'Base acadêmica e aperfeiçoamento',
      degreeLabel: 'Graduação',
      coursesLabel: 'Cursos relevantes',
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Canais diretos',
      subtitle:
        'Entre em contato por e-mail, WhatsApp, LinkedIn ou pelo formulário abaixo para conversarmos sobre desenvolvimento Full Stack PHP, backend, análise ou implantação de sistemas.',
      directChannels: 'Informações de contato',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'Copiado',
      whatsappDirect: 'Abrir WhatsApp',
      downloadCv: 'Baixar currículo em PDF',
      githubNote: 'Perfil GitHub (em atualização)',
      formTitle: 'Enviar mensagem',
      formSubtitle:
        'Preencha os campos e escolha abrir a mensagem pronta no seu e-mail ou no WhatsApp.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@empresa.com',
      topicLabel: 'Assunto',
      topics: [
        'Desenvolvedor Full Stack PHP',
        'Desenvolvedor Backend',
        'Analista de Sistemas',
        'Implantação de Sistemas',
        'Outro',
      ],
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva brevemente como posso ajudar...',
      sendEmail: 'Enviar por e-mail',
      sendWhatsapp: 'Enviar no WhatsApp',
      validationName: 'Informe seu nome.',
      validationEmail: 'Informe um e-mail válido.',
      validationMessage: 'Escreva uma mensagem com pelo menos 10 caracteres.',
      readyBannerTitle: 'Mensagem pronta para envio',
      readyBannerText:
        'Caso o aplicativo não abra automaticamente, use o link direto ou copie o texto abaixo.',
      copyFormatted: 'Copiar texto',
      copiedFormatted: 'Texto copiado',
      resetForm: 'Limpar campos',
    },
    lightbox: {
      close: 'Fechar visualização',
      previous: 'Tela anterior',
      next: 'Próxima tela',
      keyboardHint: 'Setas para navegar • ESC para fechar',
    },
    footer: {
      positioning:
        'Desenvolvedor Full Stack PHP | Backend • APIs REST • MySQL • AWS | Análise e implantação de sistemas',
      backToTop: 'Topo',
      resumeLabel: 'Currículo PDF',
    },
  },
  en: {
    pageTitle: 'Eduardo Guimarães — Full Stack PHP Developer',
    metaDescription:
      'Full Stack PHP Developer based in Curitiba, Brazil. Backend, REST APIs, MySQL, AWS, and Vue.js/Ionic. 7 web systems and 7 Android apps in production, 7 companies, 11,295 users, and 92,232 documents.',
    nav: {
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
      resume: 'Resume',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    controls: {
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      languageLabel: 'Switch language',
    },
    hero: {
      roleTitle: 'Full Stack PHP Developer',
      stackLine: 'Backend • REST APIs • MySQL • AWS • Vue.js/Ionic',
      summary:
        'I build and maintain enterprise systems in production from requirements gathering to rollout — backed by 13 years in IT and working as a Full Stack developer since July 2024.',
      ctaProjects: 'View projects',
      ctaResume: 'Download resume',
      ctaLinkedin: 'LinkedIn',
      photoHint: 'Professional photo',
      metrics: [
        { value: '7', label: 'systems in production' },
        { value: '7', label: 'Android apps' },
        { value: '7', label: 'companies served' },
        { value: '11,295', label: 'registered users' },
        { value: '92,232', label: 'documents uploaded' },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'Enterprise software aligned with daily operations',
      paragraphs: [
        'I am Eduardo Guimarães, a Full Stack PHP developer based in Curitiba, Brazil. Over 13 years in technology and IT, I moved from technical support, infrastructure, and ERP system implementations into Full Stack development in July 2024.',
        'Today I build and maintain 7 web systems and 7 Android apps in production at PH Recursos Humanos. The core platform delivers labor documents (payslips, terminations, contracts, and vacation notices) using PHP/MySQL with Adianti, Amazon EC2, RDS, S3, and Vue.js/Ionic Android apps — serving 7 companies, 11,295 registered users, and 92,232 uploaded documents.',
        'My strength is covering the full delivery cycle: gathering requirements directly with business users, modeling relational databases, writing backend and frontend code, deploying, and sustaining production systems.',
      ],
      pillars: [
        {
          label: 'Business analysis',
          text: 'Requirements gathering, business rules, and clear API and workflow documentation.',
        },
        {
          label: 'Production engineering',
          text: 'PHP (Adianti), MySQL, REST APIs, SQL Server, Vue.js, and production Ionic Android apps.',
        },
        {
          label: 'Deployment & AWS',
          text: 'Staging validation, user onboarding, and AWS operations (EC2, RDS, S3, IAM, Secrets Manager).',
        },
      ],
    },
    projects: {
      eyebrow: 'Production Projects',
      title: 'Systems built to solve concrete operational bottlenecks',
      subtitle:
        'Each case follows a Problem → Solution → Result format, pairing real production screens (with personal data redacted) and technical architecture flows.',
      filters: {
        all: 'All',
        'production-web': 'Production systems',
        integrations: 'APIs & legacy',
      },
      viewScreenshots: 'Live screen',
      viewArchitecture: 'Architecture',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      resultLabel: 'Result',
      stackLabel: 'Technologies',
      inspectDiagramHint: 'Select any stage to inspect technical details',
      openFullscreen: 'View fullscreen',
      diagramLayerLabel: 'Selected stage',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical stack and functional domain',
      subtitle:
        'Grouped by discipline using consistent levels to distinguish primary production technologies from hands-on and complementary skills.',
      legendLabel: 'Levels',
      infraFootnote:
        'Prior IT support and infrastructure background (2012–2023) provides practical context for system troubleshooting and deployments.',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Career history',
      subtitle:
        'Progression from IT infrastructure and ERP implementation to Full Stack PHP development for production systems.',
      resultsLabel: 'Key results',
      responsibilitiesLabel: 'Scope & responsibilities',
    },
    education: {
      eyebrow: 'Education & Courses',
      title: 'Academic background and training',
      degreeLabel: 'Degree',
      coursesLabel: 'Relevant courses',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Direct channels',
      subtitle:
        'Reach out by email, WhatsApp, LinkedIn, or the form below to discuss Full Stack PHP development, backend engineering, systems analysis, or system implementations.',
      directChannels: 'Contact details',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      whatsappDirect: 'Open WhatsApp',
      downloadCv: 'Download resume PDF',
      githubNote: 'GitHub profile (being updated)',
      formTitle: 'Send a message',
      formSubtitle:
        'Complete the fields below and choose to open your message ready to send via email or WhatsApp.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      topicLabel: 'Subject',
      topics: [
        'Full Stack PHP Developer',
        'Backend Developer',
        'Systems Analyst',
        'Systems Implementation',
        'Other',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly describe how I can help...',
      sendEmail: 'Send via email',
      sendWhatsapp: 'Send via WhatsApp',
      validationName: 'Please enter your name.',
      validationEmail: 'Please enter a valid email address.',
      validationMessage: 'Please enter a message of at least 10 characters.',
      readyBannerTitle: 'Message ready to send',
      readyBannerText:
        'If your app did not open automatically, use the direct link or copy the formatted message below.',
      copyFormatted: 'Copy message',
      copiedFormatted: 'Copied',
      resetForm: 'Clear fields',
    },
    lightbox: {
      close: 'Close viewer',
      previous: 'Previous screen',
      next: 'Next screen',
      keyboardHint: 'Arrow keys to navigate • ESC to close',
    },
    footer: {
      positioning:
        'Full Stack PHP Developer | Backend • REST APIs • MySQL • AWS | Systems analysis & implementation',
      backToTop: 'Top',
      resumeLabel: 'Resume PDF',
    },
  },
};
