const LANG_STORAGE_KEY = 'mkr-lang';

const TRANSLATIONS = {
  pt: {
    'nav.services': 'Serviços',
    'nav.portfolio': 'Portfólio',
    'nav.process': 'Processo',
    'nav.contact': 'Contato',
    'hero.badge': 'WEB • AUTOMAÇÃO • DESIGN OFFSET',
    'hero.titleLine1': 'Projetado para',
    'hero.titleLine2': 'funcionar.',
    'hero.subtitle': 'Não apenas para parecer.',
    'hero.description':
      'Engenharia Mecatrônica aplicada a desenvolvimento web, automação e pré-impressão offset. Da primeira ideia à entrega pronta para produção.',
    'hero.ctaPrimary': 'Ver Projetos',
    'hero.ctaSecondary': 'Falar sobre um projeto',
    'hero.figTop': 'FIG 01 / GEOMETRIA MKR',
    'hero.figBottom': 'MKR—01   ·   ESTUDO DE FORMA',
    'hero.d1': 'Entrega ágil (48h–7d)',
    'hero.d2': 'Código limpo & responsivo',
    'hero.d3': 'Escopo & prazo fechados',
    'services.eyebrow': '01 / SERVIÇOS',
    'services.title': 'A abordagem MKR',
    'services.subtitle':
      'Três frentes de trabalho, uma só premissa: projetar para o uso real.',
    'services.s1.title': 'Web & Landing Pages',
    'services.s1.desc':
      'Sites institucionais, one-pages e landing pages responsivas, pensadas para carregar rápido e orientar a conversão.',
    'services.s1.tag': 'INTERFACE / WEB',
    'services.s2.title': 'Automação & Software',
    'services.s2.desc':
      'Scripts em Python, aplicações em C#, lógica de controle para CLPs e ferramentas para rotinas técnicas.',
    'services.s2.tag': 'CONTROLE / SOFTWARE',
    'services.s3.title': 'Design Gráfico & Offset',
    'services.s3.desc':
      'Pré-impressão, fechamento de arquivos, embalagens, facas de corte e identidade visual industrial.',
    'services.s3.tag': 'IMPRESSÃO / OFFSET',
    'portfolio.eyebrow': '02 / PORTFÓLIO',
    'portfolio.title': 'Projetos em destaque',
    'portfolio.subtitle':
      'Seleção de frentes que conectam interface, eletrônica e produção gráfica.',
    'portfolio.filters.all': 'Todos',
    'portfolio.filters.web': 'Web & Landing Pages',
    'portfolio.filters.automation': 'Automação & Hardware',
    'portfolio.filters.offset': 'Design & Offset',
    'diff.figTop': 'FIG 02 / ASSINATURA',
    'diff.figBottom': 'ENGENHARIA APLICADA À PRODUÇÃO',
    'diff.eyebrow': '03 / DIFERENCIAL',
    'diff.title': 'Precisão que chega à produção.',
    'diff.description':
      'Decisões técnicas desde o início evitam retrabalho e garantem entregas prontas para operar no navegador, no equipamento ou na gráfica.',
    'diff.t1': 'Performance',
    'diff.t2': 'Escalabilidade',
    'diff.t3': 'Experiência',
    'process.eyebrow': '04 / CICLO DE ENGENHARIA',
    'process.title': 'Nosso processo',
    'process.subtitle':
      'Quatro etapas, com critérios claros da primeira conversa à entrega.',
    'process.p1.title': 'Briefing & Escopo',
    'process.p1.summary':
      'Definimos objetivos, requisitos e os critérios de entrega.',
    'process.p2.title': 'Design & Protótipo',
    'process.p2.summary': 'Validamos a proposta e os fluxos antes da produção.',
    'process.p3.title': 'Engenharia & Código',
    'process.p3.summary':
      'Implementamos a solução, testamos e ajustamos os pontos críticos.',
    'process.p4.title': 'Entrega & Deploy',
    'process.p4.summary':
      'Publicamos ou fechamos os arquivos com documentação para produção.',
    'contact.eyebrow': '05 / CONTATO',
    'contact.title': 'Pronto para tirar seu projeto do papel?',
    'contact.description':
      'Conte o que você precisa, em que fase está e qual prazo tem em mente.',
    'contact.emailLabel': 'E-mail',
    'contact.formTitle': 'Sobre o seu projeto',
    'contact.nameLabel': 'Nome',
    'contact.emailFieldLabel': 'E-mail',
    'contact.typeLabel': 'Tipo de Projeto',
    'contact.messageLabel': 'Mensagem',
    'footer.slogan': 'Projetado para funcionar. Não apenas para parecer.',
    'footer.backToTop': 'Voltar ao topo ↑',
  },
  en: {
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.process': 'Process',
    'nav.contact': 'Contact',
    'hero.badge': 'WEB • AUTOMATION • OFFSET DESIGN',
    'hero.titleLine1': 'Engineered to',
    'hero.titleLine2': 'work.',
    'hero.subtitle': 'Not just to look good.',
    'hero.description':
      'Mechatronics engineering applied to web development, automation, and offset prepress. From initial concept to production-ready delivery.',
    'hero.ctaPrimary': 'View Projects',
    'hero.ctaSecondary': 'Discuss a project',
    'hero.figTop': 'FIG 01 / MKR GEOMETRY',
    'hero.figBottom': 'MKR—01   ·   FORM STUDY',
    'hero.d1': 'Fast delivery (48h–7d)',
    'hero.d2': 'Clean & responsive code',
    'hero.d3': 'Fixed scope & timeline',
    'services.eyebrow': '01 / SERVICES',
    'services.title': 'The MKR approach',
    'services.subtitle':
      'Three areas of expertise, one premise: designing for real-world use.',
    'services.s1.title': 'Web & Landing Pages',
    'services.s1.desc':
      'Institutional websites, one-pagers, and responsive landing pages built to load fast and drive conversion.',
    'services.s1.tag': 'INTERFACE / WEB',
    'services.s2.title': 'Automation & Software',
    'services.s2.desc':
      'Python scripts, C# applications, PLC control logic, and custom tools for technical workflows.',
    'services.s2.tag': 'CONTROL / SOFTWARE',
    'services.s3.title': 'Graphic Design & Offset',
    'services.s3.desc':
      'Prepress, print-ready file preparation, packaging, dielines, and industrial visual identity.',
    'services.s3.tag': 'PRINT / OFFSET',
    'portfolio.eyebrow': '02 / PORTFOLIO',
    'portfolio.title': 'Featured projects',
    'portfolio.subtitle':
      'Selected work bridging interfaces, electronics, and print production.',
    'portfolio.filters.all': 'All',
    'portfolio.filters.web': 'Web & Landing Pages',
    'portfolio.filters.automation': 'Automation & Hardware',
    'portfolio.filters.offset': 'Design & Offset',
    'diff.figTop': 'FIG 02 / SIGNATURE',
    'diff.figBottom': 'ENGINEERING APPLIED TO PRODUCTION',
    'diff.eyebrow': '03 / DIFFERENTIAL',
    'diff.title': 'Precision that reaches production.',
    'diff.description':
      'Technical decisions from day one prevent rework and ensure deliverables ready to run in the browser, on the machine, or on press.',
    'diff.t1': 'Performance',
    'diff.t2': 'Scalability',
    'diff.t3': 'Experience',
    'process.eyebrow': '04 / ENGINEERING CYCLE',
    'process.title': 'Our process',
    'process.subtitle':
      'Four stages, with clear criteria from first call to delivery.',
    'process.p1.title': 'Briefing & Scope',
    'process.p1.summary':
      'We define goals, requirements, and delivery criteria.',
    'process.p2.title': 'Design & Prototype',
    'process.p2.summary':
      'We validate the concept and user flows before production.',
    'process.p3.title': 'Engineering & Code',
    'process.p3.summary':
      'We build the solution, test it, and refine critical details.',
    'process.p4.title': 'Delivery & Deploy',
    'process.p4.summary':
      'We launch or finalize files with production documentation.',
    'contact.eyebrow': '05 / CONTACT',
    'contact.title': 'Ready to bring your project to life?',
    'contact.description':
      'Tell us what you need, what stage you are in, and your target timeline.',
    'contact.emailLabel': 'Email',
    'contact.formTitle': 'About your project',
    'contact.nameLabel': 'Name',
    'contact.emailFieldLabel': 'Email',
    'contact.typeLabel': 'Project Type',
    'contact.messageLabel': 'Message',
    'footer.slogan': 'Engineered to work. Not just to look good.',
    'footer.backToTop': 'Back to top ↑',
  },
};

const PORTFOLIO_META = {
  pt: {
    selectedSingular: 'PROJETO SELECIONADO',
    selectedPlural: 'PROJETOS SELECIONADOS',
    viewDetails: 'Ver detalhes',
    closeLabel: 'Fechar ×',
    modalCtaLabel: 'Solicitar projeto similar',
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
  en: {
    selectedSingular: 'SELECTED PROJECT',
    selectedPlural: 'SELECTED PROJECTS',
    viewDetails: 'View details',
    closeLabel: 'Close ×',
    modalCtaLabel: 'Request similar project',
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
};

const FORM_META = {
  pt: {
    namePlaceholder: 'Seu nome',
    emailPlaceholder: 'mikaelramostecno@gmail.com',
    typePlaceholder: 'Selecione uma categoria',
    typeOptions: [
      'Web & Landing Pages',
      'Automação & Software',
      'Design Gráfico & Offset',
      'Outro / Consultoria Técnica',
    ],
    messagePlaceholder: 'Descreva o que você quer criar.',
    submitLabel: 'Enviar mensagem',
    submittingLabel: 'Enviando...',
    successMessage:
      'Mensagem enviada com sucesso! Em breve entraremos em contato sobre o seu projeto.',
    errorMessage:
      'Não foi possível enviar automaticamente agora. Você pode tentar novamente ou abrir no seu e-mail.',
    mailtoFallbackLabel: 'Abrir no aplicativo de e-mail',
  },
  en: {
    namePlaceholder: 'Your name',
    emailPlaceholder: 'mikaelramostecno@gmail.com',
    typePlaceholder: 'Select a category',
    typeOptions: [
      'Web & Landing Pages',
      'Automation & Software',
      'Graphic Design & Offset',
      'Other / Technical Consulting',
    ],
    messagePlaceholder: 'Describe what you want to build.',
    submitLabel: 'Send message',
    submittingLabel: 'Sending...',
    successMessage:
      'Message sent successfully! We will get back to you soon about your project.',
    errorMessage:
      'Could not send automatically right now. You can try again or open your email app.',
    mailtoFallbackLabel: 'Open in email app',
  },
};

function detectInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }

  const langs =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  const primary = (langs[0] || '').toLowerCase();
  return primary.startsWith('pt') ? 'pt' : 'en';
}

let currentLang = detectInitialLanguage();
let activeFilter = 'all';
let activeModalProject = null;
let isSubmitting = false;

const navLinksEl = document.getElementById('nav-links');
const hamburgerBtn = document.getElementById('hamburger-btn');
const portfolioCountEl = document.getElementById('portfolio-count');
const portfolioGridEl = document.getElementById('portfolio-grid');
const modalEl = document.getElementById('project-modal');
const modalCardEl = document.getElementById('modal-card');
const modalCategoryEl = document.getElementById('modal-category');
const modalTitleEl = document.getElementById('modal-project-title');
const modalDescEl = document.getElementById('modal-description');
const modalScopeLabelEl = document.getElementById('modal-scope-label');
const modalScopeTextEl = document.getElementById('modal-scope-text');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCtaBtn = document.getElementById('modal-cta-btn');
const modalCtaTextEl = document.getElementById('modal-cta-text');

const contactFormEl = document.getElementById('contact-form');
const formNameEl = document.getElementById('form-name');
const formEmailEl = document.getElementById('form-email');
const formTypeEl = document.getElementById('form-type');
const formMessageEl = document.getElementById('form-message');
const formFeedbackEl = document.getElementById('form-feedback-area');
const formSubmitBtn = document.getElementById('form-submit-btn');
const formSubmitTextEl = document.getElementById('form-submit-text');

function setMobileMenu(open) {
  if (!navLinksEl || !hamburgerBtn) return;
  navLinksEl.classList.toggle('open', open);
  hamburgerBtn.setAttribute('aria-expanded', String(open));
  hamburgerBtn.textContent = open ? '×' : '☰';
}

function renderPortfolio() {
  const meta = PORTFOLIO_META[currentLang];
  const filtered =
    activeFilter === 'all'
      ? meta.items
      : meta.items.filter((item) => item.category === activeFilter);

  const countPrefix = String(filtered.length).padStart(2, '0');
  const countLabel =
    filtered.length === 1 ? meta.selectedSingular : meta.selectedPlural;
  if (portfolioCountEl) {
    portfolioCountEl.textContent = `${countPrefix} / ${countLabel}`;
  }

  if (!portfolioGridEl) return;
  portfolioGridEl.innerHTML = '';

  filtered.forEach((project) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'project-card';
    btn.innerHTML = `
      <div class="project-thumb ${project.thumbnailBg === 'ice' ? 'ice' : ''}">
        <img src="${project.image}" alt="" class="project-thumb-img" />
        <span class="project-thumb-code">${project.codeLabel}</span>
      </div>
      <div class="project-body">
        <span class="project-category">${project.categoryLabel}</span>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-summary">${project.summary}</p>
        <div class="project-footer">
          <span>${meta.viewDetails}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    `;
    btn.addEventListener('click', () => openModal(project));
    portfolioGridEl.appendChild(btn);
  });
}

function openModal(project) {
  activeModalProject = project;
  const meta = PORTFOLIO_META[currentLang];
  if (
    !modalEl ||
    !modalCategoryEl ||
    !modalTitleEl ||
    !modalDescEl ||
    !modalScopeLabelEl ||
    !modalScopeTextEl ||
    !modalCloseBtn ||
    !modalCtaTextEl
  ) {
    return;
  }

  modalCategoryEl.textContent = project.categoryLabel;
  modalTitleEl.textContent = project.title;
  modalDescEl.textContent = project.modalDescription;
  modalScopeLabelEl.textContent = project.modalScopeLabel;
  modalScopeTextEl.textContent = project.modalScopeText;
  modalCloseBtn.textContent = meta.closeLabel;
  modalCloseBtn.setAttribute('aria-label', meta.closeLabel);
  modalCtaTextEl.textContent = meta.modalCtaLabel;
  modalEl.hidden = false;
}

function closeModal() {
  activeModalProject = null;
  if (modalEl) {
    modalEl.hidden = true;
  }
}

function renderFormTexts() {
  const f = FORM_META[currentLang];
  const prevValue = formTypeEl ? formTypeEl.value : '';

  if (formNameEl) formNameEl.placeholder = f.namePlaceholder;
  if (formEmailEl) formEmailEl.placeholder = f.emailPlaceholder;
  if (formMessageEl) formMessageEl.placeholder = f.messagePlaceholder;
  if (formSubmitTextEl) {
    formSubmitTextEl.textContent = isSubmitting
      ? f.submittingLabel
      : f.submitLabel;
  }

  if (formTypeEl) {
    formTypeEl.innerHTML = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.disabled = true;
    defaultOpt.selected = !prevValue;
    defaultOpt.textContent = f.typePlaceholder;
    formTypeEl.appendChild(defaultOpt);

    f.typeOptions.forEach((optLabel) => {
      const opt = document.createElement('option');
      opt.value = optLabel;
      opt.textContent = optLabel;
      if (prevValue === optLabel) opt.selected = true;
      formTypeEl.appendChild(opt);
    });
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle(
      'active',
      btn.getAttribute('data-lang-btn') === lang,
    );
  });

  renderPortfolio();
  renderFormTexts();

  if (activeModalProject) {
    const updated = PORTFOLIO_META[lang].items.find(
      (item) => item.id === activeModalProject.id,
    );
    if (updated) openModal(updated);
  }
}

// Language switchers
document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.getAttribute('data-lang-btn');
    if (next !== 'pt' && next !== 'en') return;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    applyLanguage(next);
  });
});

// Mobile menu
if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinksEl && navLinksEl.classList.contains('open');
    setMobileMenu(!isOpen);
  });
}

// Smooth scroll triggers
document.querySelectorAll('[data-scroll-to]').forEach((el) => {
  el.addEventListener('click', () => {
    setMobileMenu(false);
    const id = el.getAttribute('data-scroll-to');
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.querySelectorAll('[data-scroll-top]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Portfolio filters
document.querySelectorAll('[data-filter]').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeFilter = chip.getAttribute('data-filter') || 'all';
    document.querySelectorAll('[data-filter]').forEach((c) => {
      const selected = c === chip;
      c.classList.toggle('active', selected);
      c.setAttribute('aria-selected', String(selected));
    });
    renderPortfolio();
  });
});

// Modal events
if (modalEl) {
  modalEl.addEventListener('click', closeModal);
}
if (modalCardEl) {
  modalCardEl.addEventListener('click', (e) => e.stopPropagation());
}
if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeModal);
}
if (modalCtaBtn) {
  modalCtaBtn.addEventListener('click', () => {
    if (!activeModalProject) return;
    const categoryToSelect = activeModalProject.formCategory;
    closeModal();
    if (formTypeEl) {
      formTypeEl.value = categoryToSelect;
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeModalProject) {
    closeModal();
  }
});

// Contact form submission
if (contactFormEl) {
  contactFormEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const f = FORM_META[currentLang];
    const name = formNameEl ? formNameEl.value.trim() : '';
    const email = formEmailEl ? formEmailEl.value.trim() : '';
    const projectType = formTypeEl ? formTypeEl.value : '';
    const message = formMessageEl ? formMessageEl.value.trim() : '';

    isSubmitting = true;
    if (formSubmitBtn) formSubmitBtn.disabled = true;
    if (formSubmitTextEl) formSubmitTextEl.textContent = f.submittingLabel;
    if (formFeedbackEl) formFeedbackEl.innerHTML = '';

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/mikaelramostecno@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            projectType,
            message,
            _subject: `[MKR Site] Novo contato: ${projectType || 'Projeto'}`,
            _template: 'table',
          }),
        },
      );

      if (!response.ok) {
        throw new Error('Request failed');
      }

      if (formFeedbackEl) {
        formFeedbackEl.innerHTML = `<p class="form-feedback" role="status">${f.successMessage}</p>`;
      }
      contactFormEl.reset();
    } catch {
      const mailtoHref = `mailto:mikaelramostecno@gmail.com?subject=${encodeURIComponent(
        `[MKR Site] ${projectType || 'Projeto'} - ${name}`,
      )}&body=${encodeURIComponent(
        `Nome: ${name}\nE-mail: ${email}\nTipo de Projeto: ${projectType}\n\nMensagem:\n${message}`,
      )}`;

      if (formFeedbackEl) {
        formFeedbackEl.innerHTML = `
          <div class="form-feedback form-feedback-error" role="alert">
            <p>${f.errorMessage}</p>
            <a href="${mailtoHref}" class="form-fallback-link">${f.mailtoFallbackLabel} ↗</a>
          </div>
        `;
      }
    } finally {
      isSubmitting = false;
      if (formSubmitBtn) formSubmitBtn.disabled = false;
      if (formSubmitTextEl) formSubmitTextEl.textContent = f.submitLabel;
    }
  });
}

// Initialize
applyLanguage(currentLang);
