export type Lang = 'pt' | 'en';

export type ProjectCategory =
  | 'all'
  | 'web'
  | 'automation'
  | 'offset';

export interface ServiceItem {
  number: string;
  icon: string;
  title: string;
  description: string;
  discipline: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  codeLabel: string;
  thumbnailBg: 'dark' | 'ice';
  image: string;
  title: string;
  summary: string;
  modalDescription: string;
  modalScopeLabel: string;
  modalScopeText: string;
  formCategory: string;
}

export interface ProcessStepItem {
  number: string;
  icon: string;
  title: string;
  summary: string;
}

export interface SiteContent {
  nav: {
    services: string;
    portfolio: string;
    process: string;
    contact: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    figTop: string;
    figBottom: string;
    disciplines: { number: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    selectedSingular: string;
    selectedPlural: string;
    viewDetails: string;
    closeLabel: string;
    modalCtaLabel: string;
    emptyMessage: string;
    items: ProjectItem[];
  };
  differential: {
    figTop: string;
    figCode: string;
    figBottom: string;
    eyebrow: string;
    title: string;
    description: string;
    tags: string[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStepItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    githubLabel: string;
    emailLabel: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    typeLabel: string;
    typePlaceholder: string;
    typeOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    errorMessage: string;
    mailtoFallbackLabel: string;
  };
  footer: {
    slogan: string;
    copyright: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  pt: {
    nav: {
      services: 'Serviços',
      portfolio: 'Portfólio',
      process: 'Processo',
      contact: 'Contato',
    },
    hero: {
      badge: 'WEB • AUTOMAÇÃO • DESIGN OFFSET',
      titleLine1: 'Projetado para',
      titleLine2: 'funcionar.',
      subtitle: 'Não apenas para parecer.',
      description:
        'Engenharia Mecatrônica aplicada a desenvolvimento web, automação e pré-impressão offset. Da primeira ideia à entrega pronta para produção.',
      ctaPrimary: 'Ver Projetos',
      ctaSecondary: 'Falar sobre um projeto',
      figTop: 'FIG 01 / GEOMETRIA MKR',
      figBottom: 'MKR—01   ·   ESTUDO DE FORMA',
      disciplines: [
        { number: '01', label: 'Entrega ágil (48h–7d)' },
        { number: '02', label: 'Código limpo & responsivo' },
        { number: '03', label: 'Escopo & prazo fechados' },
      ],
    },
    services: {
      eyebrow: '01 / SERVIÇOS',
      title: 'A abordagem MKR',
      subtitle: 'Três frentes de trabalho, uma só premissa: projetar para o uso real.',
      items: [
        {
          number: '01',
          icon: './assets/service-web.svg',
          title: 'Web & Landing Pages',
          description:
            'Sites institucionais, one-pages e landing pages responsivas, pensadas para carregar rápido e orientar a conversão.',
          discipline: 'INTERFACE / WEB',
        },
        {
          number: '02',
          icon: './assets/service-automation.svg',
          title: 'Automação & Software',
          description:
            'Scripts em Python, aplicações em C#, lógica de controle para CLPs e ferramentas para rotinas técnicas.',
          discipline: 'CONTROLE / SOFTWARE',
        },
        {
          number: '03',
          icon: './assets/service-offset.svg',
          title: 'Design Gráfico & Offset',
          description:
            'Pré-impressão, fechamento de arquivos, embalagens, facas de corte e identidade visual industrial.',
          discipline: 'IMPRESSÃO / OFFSET',
        },
      ],
    },
    portfolio: {
      eyebrow: '02 / PORTFÓLIO',
      title: 'Projetos em destaque',
      subtitle: 'Seleção de frentes que conectam interface, eletrônica e produção gráfica.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'web', label: 'Web & Landing Pages' },
        { id: 'automation', label: 'Automação & Hardware' },
        { id: 'offset', label: 'Design & Offset' },
      ],
      selectedSingular: 'PROJETO SELECIONADO',
      selectedPlural: 'PROJETOS SELECIONADOS',
      viewDetails: 'Ver detalhes',
      closeLabel: 'Fechar ×',
      modalCtaLabel: 'Solicitar projeto similar',
      emptyMessage: 'Nenhum projeto encontrado nesta categoria.',
      items: [
        {
          id: 'landing-pages',
          category: 'web',
          categoryLabel: 'WEB & LANDING PAGES',
          codeLabel: 'MKR—01  /  WEB / UX',
          thumbnailBg: 'dark',
          image: './assets/project-web.svg',
          title: 'Landing pages de alta conversão',
          summary:
            'Página responsiva com hierarquia de oferta, chamadas claras e foco no carregamento.',
          modalDescription:
            'Proposta para apresentar uma oferta com clareza e reduzir os passos até o contato.',
          modalScopeLabel: 'ESCOPO PREVISTO',
          modalScopeText:
            'Estrutura de conteúdo, layout responsivo e diretrizes de desempenho.',
          formCategory: 'Web & Landing Pages',
        },
        {
          id: 'macro-keyboard',
          category: 'automation',
          categoryLabel: 'AUTOMAÇÃO & HARDWARE',
          codeLabel: 'MKR—02  /  PCB / 3D / FIRMWARE',
          thumbnailBg: 'dark',
          image: './assets/project-keyboard.svg',
          title: 'Teclado macro customizado',
          summary:
            'Projeto de teclado programável com PCB, gabinete modelado em 3D e firmware.',
          modalDescription:
            'Conceito de teclado dedicado a atalhos e rotinas repetitivas.',
          modalScopeLabel: 'ESCOPO PREVISTO',
          modalScopeText:
            'Placa de circuito impresso, gabinete 3D e firmware para configurar as macros.',
          formCategory: 'Automação & Software',
        },
        {
          id: 'offset-prepress',
          category: 'offset',
          categoryLabel: 'DESIGN & OFFSET',
          codeLabel: 'MKR—03  /  PRÉ-IMPRESSÃO / OFFSET',
          thumbnailBg: 'ice',
          image: './assets/project-offset.svg',
          title: 'Pré-impressão & facas de corte offset',
          summary:
            'Estudo de embalagem com faca, marcações de dobra, sangria e conferência de arquivo.',
          modalDescription:
            'Estudo de preparação de embalagem para impressão e acabamento.',
          modalScopeLabel: 'ESCOPO PREVISTO',
          modalScopeText:
            'Planta da faca, linhas de dobra, sangria e checklist para o fechamento do arquivo.',
          formCategory: 'Design Gráfico & Offset',
        },
      ],
    },
    differential: {
      figTop: 'FIG 02 / ASSINATURA',
      figCode: 'MKR—02',
      figBottom: 'ENGENHARIA APLICADA À PRODUÇÃO',
      eyebrow: '03 / DIFERENCIAL',
      title: 'Precisão que chega à produção.',
      description:
        'Decisões técnicas desde o início evitam retrabalho e garantem entregas prontas para operar no navegador, no equipamento ou na gráfica.',
      tags: ['Performance', 'Escalabilidade', 'Experiência'],
    },
    process: {
      eyebrow: '04 / CICLO DE ENGENHARIA',
      title: 'Nosso processo',
      subtitle: 'Quatro etapas, com critérios claros da primeira conversa à entrega.',
      steps: [
        {
          number: '01',
          icon: './assets/step-01.svg',
          title: 'Briefing & Escopo',
          summary: 'Definimos objetivos, requisitos e os critérios de entrega.',
        },
        {
          number: '02',
          icon: './assets/step-02.svg',
          title: 'Design & Protótipo',
          summary: 'Validamos a proposta e os fluxos antes da produção.',
        },
        {
          number: '03',
          icon: './assets/step-03.svg',
          title: 'Engenharia & Código',
          summary: 'Implementamos a solução, testamos e ajustamos os pontos críticos.',
        },
        {
          number: '04',
          icon: './assets/step-04.svg',
          title: 'Entrega & Deploy',
          summary: 'Publicamos ou fechamos os arquivos com documentação para produção.',
        },
      ],
    },
    contact: {
      eyebrow: '05 / CONTATO',
      title: 'Pronto para tirar seu projeto do papel?',
      description:
        'Conte o que você precisa, em que fase está e qual prazo tem em mente.',
      githubLabel: 'GitHub',
      emailLabel: 'E-mail',
      formTitle: 'Sobre o seu projeto',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome',
      emailFieldLabel: 'E-mail',
      emailPlaceholder: 'mikaelramostecno@gmail.com',
      typeLabel: 'Tipo de Projeto',
      typePlaceholder: 'Selecione uma categoria',
      typeOptions: [
        'Web & Landing Pages',
        'Automação & Software',
        'Design Gráfico & Offset',
        'Outro / Consultoria Técnica',
      ],
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Descreva o que você quer criar.',
      submitLabel: 'Enviar mensagem',
      submittingLabel: 'Enviando...',
      successMessage:
        'Mensagem enviada com sucesso! Em breve entraremos em contato sobre o seu projeto.',
      errorMessage:
        'Não foi possível enviar automaticamente agora. Você pode tentar novamente ou abrir no seu e-mail.',
      mailtoFallbackLabel: 'Abrir no aplicativo de e-mail',
    },
    footer: {
      slogan: 'Projetado para funcionar. Não apenas para parecer.',
      copyright: '© MKR',
      backToTop: 'Voltar ao topo ↑',
    },
  },
  en: {
    nav: {
      services: 'Services',
      portfolio: 'Portfolio',
      process: 'Process',
      contact: 'Contact',
    },
    hero: {
      badge: 'WEB • AUTOMATION • OFFSET DESIGN',
      titleLine1: 'Engineered to',
      titleLine2: 'work.',
      subtitle: 'Not just to look good.',
      description:
        'Mechatronics engineering applied to web development, automation, and offset prepress. From initial concept to production-ready delivery.',
      ctaPrimary: 'View Projects',
      ctaSecondary: 'Discuss a project',
      figTop: 'FIG 01 / MKR GEOMETRY',
      figBottom: 'MKR—01   ·   FORM STUDY',
      disciplines: [
        { number: '01', label: 'Fast delivery (48h–7d)' },
        { number: '02', label: 'Clean & responsive code' },
        { number: '03', label: 'Fixed scope & timeline' },
      ],
    },
    services: {
      eyebrow: '01 / SERVICES',
      title: 'The MKR approach',
      subtitle: 'Three areas of expertise, one premise: designing for real-world use.',
      items: [
        {
          number: '01',
          icon: './assets/service-web.svg',
          title: 'Web & Landing Pages',
          description:
            'Institutional websites, one-pagers, and responsive landing pages built to load fast and drive conversion.',
          discipline: 'INTERFACE / WEB',
        },
        {
          number: '02',
          icon: './assets/service-automation.svg',
          title: 'Automation & Software',
          description:
            'Python scripts, C# applications, PLC control logic, and custom tools for technical workflows.',
          discipline: 'CONTROL / SOFTWARE',
        },
        {
          number: '03',
          icon: './assets/service-offset.svg',
          title: 'Graphic Design & Offset',
          description:
            'Prepress, print-ready file preparation, packaging, dielines, and industrial visual identity.',
          discipline: 'PRINT / OFFSET',
        },
      ],
    },
    portfolio: {
      eyebrow: '02 / PORTFOLIO',
      title: 'Featured projects',
      subtitle: 'Selected work bridging interfaces, electronics, and print production.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'web', label: 'Web & Landing Pages' },
        { id: 'automation', label: 'Automation & Hardware' },
        { id: 'offset', label: 'Design & Offset' },
      ],
      selectedSingular: 'SELECTED PROJECT',
      selectedPlural: 'SELECTED PROJECTS',
      viewDetails: 'View details',
      closeLabel: 'Close ×',
      modalCtaLabel: 'Request similar project',
      emptyMessage: 'No projects found in this category.',
      items: [
        {
          id: 'landing-pages',
          category: 'web',
          categoryLabel: 'WEB & LANDING PAGES',
          codeLabel: 'MKR—01  /  WEB / UX',
          thumbnailBg: 'dark',
          image: './assets/project-web.svg',
          title: 'High-converting landing pages',
          summary:
            'Responsive page with clear offer hierarchy, strong CTAs, and performance focus.',
          modalDescription:
            'Structured to present an offer clearly and reduce friction to contact.',
          modalScopeLabel: 'EXPECTED SCOPE',
          modalScopeText:
            'Content architecture, responsive layout, and performance guidelines.',
          formCategory: 'Web & Landing Pages',
        },
        {
          id: 'macro-keyboard',
          category: 'automation',
          categoryLabel: 'AUTOMATION & HARDWARE',
          codeLabel: 'MKR—02  /  PCB / 3D / FIRMWARE',
          thumbnailBg: 'dark',
          image: './assets/project-keyboard.svg',
          title: 'Custom macro keypad',
          summary:
            'Programmable keypad with custom PCB, 3D-modeled enclosure, and firmware.',
          modalDescription:
            'Dedicated keypad concept for shortcuts and repetitive workflows.',
          modalScopeLabel: 'EXPECTED SCOPE',
          modalScopeText:
            'Printed circuit board, 3D enclosure, and firmware for macro configuration.',
          formCategory: 'Automation & Software',
        },
        {
          id: 'offset-prepress',
          category: 'offset',
          categoryLabel: 'DESIGN & OFFSET',
          codeLabel: 'MKR—03  /  PREPRESS / OFFSET',
          thumbnailBg: 'ice',
          image: './assets/project-offset.svg',
          title: 'Prepress & offset dielines',
          summary:
            'Packaging study with dielines, fold marks, bleed, and preflight checks.',
          modalDescription:
            'Packaging preparation study for offset printing and finishing.',
          modalScopeLabel: 'EXPECTED SCOPE',
          modalScopeText:
            'Dieline blueprint, fold lines, bleed setup, and preflight checklist.',
          formCategory: 'Graphic Design & Offset',
        },
      ],
    },
    differential: {
      figTop: 'FIG 02 / SIGNATURE',
      figCode: 'MKR—02',
      figBottom: 'ENGINEERING APPLIED TO PRODUCTION',
      eyebrow: '03 / DIFFERENTIAL',
      title: 'Precision that reaches production.',
      description:
        'Technical decisions from day one prevent rework and ensure deliverables ready to run in the browser, on the machine, or on press.',
      tags: ['Performance', 'Scalability', 'Experience'],
    },
    process: {
      eyebrow: '04 / ENGINEERING CYCLE',
      title: 'Our process',
      subtitle: 'Four stages, with clear criteria from first call to delivery.',
      steps: [
        {
          number: '01',
          icon: './assets/step-01.svg',
          title: 'Briefing & Scope',
          summary: 'We define goals, requirements, and delivery criteria.',
        },
        {
          number: '02',
          icon: './assets/step-02.svg',
          title: 'Design & Prototype',
          summary: 'We validate the concept and user flows before production.',
        },
        {
          number: '03',
          icon: './assets/step-03.svg',
          title: 'Engineering & Code',
          summary: 'We build the solution, test it, and refine critical details.',
        },
        {
          number: '04',
          icon: './assets/step-04.svg',
          title: 'Delivery & Deploy',
          summary: 'We launch or finalize files with production documentation.',
        },
      ],
    },
    contact: {
      eyebrow: '05 / CONTACT',
      title: 'Ready to bring your project to life?',
      description:
        'Tell us what you need, what stage you are in, and your target timeline.',
      githubLabel: 'GitHub',
      emailLabel: 'Email',
      formTitle: 'About your project',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailFieldLabel: 'Email',
      emailPlaceholder: 'mikaelramostecno@gmail.com',
      typeLabel: 'Project Type',
      typePlaceholder: 'Select a category',
      typeOptions: [
        'Web & Landing Pages',
        'Automation & Software',
        'Graphic Design & Offset',
        'Other / Technical Consulting',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Describe what you want to build.',
      submitLabel: 'Send message',
      submittingLabel: 'Sending...',
      successMessage:
        'Message sent successfully! We will get back to you soon about your project.',
      errorMessage:
        'Could not send automatically right now. You can try again or open your email app.',
      mailtoFallbackLabel: 'Open in email app',
    },
    footer: {
      slogan: 'Engineered to work. Not just to look good.',
      copyright: '© MKR',
      backToTop: 'Back to top ↑',
    },
  },
};
