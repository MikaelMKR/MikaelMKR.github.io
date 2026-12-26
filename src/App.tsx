import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ProjectModal } from './components/ProjectModal';
import { CONTENT, Lang, ProjectCategory, ProjectItem } from './data/content';

const LANG_STORAGE_KEY = 'mkr-lang';

function detectInitialLanguage(): Lang {
  if (typeof window === 'undefined') return 'pt';

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  const browserLangs =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  const primary = (browserLangs[0] || '').toLowerCase();
  return primary.startsWith('pt') ? 'pt' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectInitialLanguage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const handleLanguageChange = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return t.portfolio.items;
    return t.portfolio.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, t.portfolio.items]);

  const countPrefix = String(filteredProjects.length).padStart(2, '0');
  const countLabel =
    filteredProjects.length === 1
      ? t.portfolio.selectedSingular
      : t.portfolio.selectedPlural;

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestProject = (project: ProjectItem) => {
    setSelectedProject(null);
    setProjectType(project.formCategory);
    scrollToSection('contato');
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitStatus === 'submitting') return;

    setSubmitStatus('submitting');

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

      setSubmitStatus('success');
      setName('');
      setEmail('');
      setProjectType('');
      setMessage('');
    } catch {
      setSubmitStatus('error');
    }
  };

  const mailtoHref = `mailto:mikaelramostecno@gmail.com?subject=${encodeURIComponent(
    `[MKR Site] ${projectType || 'Projeto'} - ${name}`,
  )}&body=${encodeURIComponent(
    `Nome: ${name}\nE-mail: ${email}\nTipo de Projeto: ${projectType}\n\nMensagem:\n${message}`,
  )}`;

  return (
    <div id="top">
      {/* Fixed Header */}
      <header className="site-header">
        <div className="site-header-inner">
          <div className="header-brand-row">
            <a
              href="#top"
              className="brand-logo"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              aria-label="MKR"
            >
              <img
                src="./assets/mkr-logo-nav.svg"
                alt="MKR"
                className="brand-logo-img"
              />
            </a>

            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={`lang-btn ${lang === 'pt' ? 'active' : ''}`}
                onClick={() => handleLanguageChange('pt')}
              >
                PT
              </button>
              <span className="lang-sep">/</span>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => handleLanguageChange('en')}
              >
                EN
              </button>
            </div>

            <div className="mobile-header-actions">
              <button
                type="button"
                className="mobile-contact-btn"
                onClick={() => scrollToSection('contato')}
              >
                {t.nav.contact}
              </button>
              <button
                type="button"
                className="hamburger-btn"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? '×' : '☰'}
              </button>
            </div>
          </div>

          <nav
            className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}
            aria-label="Navegação principal"
          >
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('servicos')}
            >
              {t.nav.services}
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('portfolio')}
            >
              {t.nav.portfolio}
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('processo')}
            >
              {t.nav.process}
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('contato')}
            >
              {t.nav.contact}
            </button>
          </nav>
        </div>
      </header>

      <div className="header-spacer" aria-hidden="true" />

      <main>
        {/* Hero */}
        <section className="section-dark hero-section">
          <div className="section-inner hero-inner">
            <div className="hero-main">
              <div className="hero-copy">
                <div className="hero-badge">
                  <span className="hero-badge-dot" aria-hidden="true">
                    ●
                  </span>
                  <span className="hero-badge-text">{t.hero.badge}</span>
                </div>

                <div className="hero-slogan">
                  <h1 className="hero-h1">
                    {t.hero.titleLine1}
                    <span className="hero-h1-accent">{t.hero.titleLine2}</span>
                  </h1>
                  <p className="hero-h2">{t.hero.subtitle}</p>
                </div>

                <p className="hero-description">{t.hero.description}</p>

                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => scrollToSection('portfolio')}
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => scrollToSection('contato')}
                  >
                    <span>{t.hero.ctaSecondary}</span>
                    <span className="btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                </div>
              </div>

              <div className="hero-blueprint">
                <img
                  src="./assets/hero-hex-desktop.svg"
                  alt=""
                  className="hero-blueprint-img hero-blueprint-img-desktop"
                />
                <img
                  src="./assets/hero-hex-mobile.svg"
                  alt=""
                  className="hero-blueprint-img hero-blueprint-img-mobile"
                />
                <span className="blueprint-label-top">{t.hero.figTop}</span>
                <span className="blueprint-label-bottom">{t.hero.figBottom}</span>
              </div>
            </div>

            <div className="hero-disciplines">
              {t.hero.disciplines.map((item) => (
                <div key={item.number} className="discipline-item">
                  <span className="discipline-num">{item.number}</span>
                  <span className="discipline-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 / Services */}
        <section id="servicos" className="section-light services-section">
          <div className="section-inner services-inner">
            <div className="section-header">
              <span className="eyebrow eyebrow-light">{t.services.eyebrow}</span>
              <h2 className="section-title section-title-light">
                {t.services.title}
              </h2>
              <p className="section-subtitle section-subtitle-light">
                {t.services.subtitle}
              </p>
            </div>

            <div className="services-grid">
              {t.services.items.map((service) => (
                <article key={service.number} className="service-card">
                  <div className="service-card-top">
                    <div className="service-icon-box">
                      <img
                        src={service.icon}
                        alt=""
                        className="service-icon-img"
                      />
                    </div>
                    <span className="service-num">{service.number}</span>
                  </div>

                  <div className="service-body">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                  </div>

                  <span className="service-discipline">
                    {service.discipline}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Portfolio */}
        <section id="portfolio" className="section-surface-light portfolio-section">
          <div className="section-inner portfolio-inner">
            <div className="section-header">
              <span className="eyebrow eyebrow-light">{t.portfolio.eyebrow}</span>
              <h2 className="section-title section-title-light">
                {t.portfolio.title}
              </h2>
              <p className="section-subtitle section-subtitle-light">
                {t.portfolio.subtitle}
              </p>
            </div>

            <div className="portfolio-interactive">
              <div
                className="portfolio-filters"
                role="tablist"
                aria-label="Filtros do portfólio"
              >
                {t.portfolio.filters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === filter.id}
                    className={`filter-chip ${
                      activeCategory === filter.id ? 'active' : ''
                    }`}
                    onClick={() => setActiveCategory(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <p className="portfolio-count">
                {countPrefix} / {countLabel}
              </p>

              <div className="portfolio-grid">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    className="project-card"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div
                      className={`project-thumb ${
                        project.thumbnailBg === 'ice' ? 'ice' : ''
                      }`}
                    >
                      <img
                        src={project.image}
                        alt=""
                        className="project-thumb-img"
                      />
                      <span className="project-thumb-code">
                        {project.codeLabel}
                      </span>
                    </div>

                    <div className="project-body">
                      <span className="project-category">
                        {project.categoryLabel}
                      </span>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                      <div className="project-footer">
                        <span>{t.portfolio.viewDetails}</span>
                        <span aria-hidden="true">→</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03 / Differential */}
        <section id="diferencial" className="section-dark differential-section">
          <div className="section-inner differential-inner">
            <div className="identity-plate">
              <div className="plate-header">
                <span className="plate-fig">{t.differential.figTop}</span>
                <span className="plate-code">{t.differential.figCode}</span>
              </div>

              <div className="plate-logo-wrap">
                <img
                  src="./assets/mkr-logo-card.svg"
                  alt="MKR"
                  className="plate-logo-img"
                />
              </div>

              <div className="plate-footer">{t.differential.figBottom}</div>
            </div>

            <div className="differential-copy">
              <span className="eyebrow eyebrow-dark">
                {t.differential.eyebrow}
              </span>
              <h2 className="section-title section-title-dark">
                {t.differential.title}
              </h2>
              <p className="section-subtitle section-subtitle-dark">
                {t.differential.description}
              </p>
              <div className="differential-tags">
                {t.differential.tags.map((tag) => (
                  <span key={tag} className="differential-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 / Process */}
        <section id="processo" className="section-dark process-section">
          <div className="section-inner process-inner">
            <div className="section-header">
              <span className="eyebrow eyebrow-dark">{t.process.eyebrow}</span>
              <h2 className="section-title section-title-dark">
                {t.process.title}
              </h2>
              <p className="section-subtitle section-subtitle-dark">
                {t.process.subtitle}
              </p>
            </div>

            <div className="process-grid">
              {t.process.steps.map((step) => (
                <article key={step.number} className="process-card">
                  <div className="process-milestone">
                    <span className="process-num">{step.number}</span>
                    <span className="process-line" aria-hidden="true" />
                    <img src={step.icon} alt="" className="process-icon" />
                  </div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-summary">{step.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Contact */}
        <section id="contato" className="section-surface-dark contact-section">
          <div className="section-inner contact-inner">
            <div className="contact-copy">
              <span className="eyebrow eyebrow-dark">{t.contact.eyebrow}</span>
              <h2 className="section-title section-title-dark">
                {t.contact.title}
              </h2>
              <p className="section-subtitle section-subtitle-dark">
                {t.contact.description}
              </p>

              <div className="contact-channels">
                <a
                  href="https://github.com/MikaelMKR"
                  target="_blank"
                  rel="noreferrer"
                  className="channel-chip"
                >
                  <span>{t.contact.githubLabel}</span>
                  <span className="channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a href="mailto:mikaelramostecno@gmail.com" className="channel-chip">
                  <span>{t.contact.emailLabel}</span>
                  <span className="channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <h3 className="form-title">{t.contact.formTitle}</h3>

              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">{t.contact.nameLabel}</span>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder={t.contact.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span className="form-label">
                    {t.contact.emailFieldLabel}
                  </span>
                  <input
                    type="email"
                    required
                    className="form-input"
                    placeholder={t.contact.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
              </div>

              <label className="form-field">
                <span className="form-label">{t.contact.typeLabel}</span>
                <div className="form-select-wrap">
                  <select
                    required
                    className="form-select"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                  >
                    <option value="" disabled>
                      {t.contact.typePlaceholder}
                    </option>
                    {t.contact.typeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <span className="form-select-chevron" aria-hidden="true">
                    ⌄
                  </span>
                </div>
              </label>

              <label className="form-field">
                <span className="form-label">{t.contact.messageLabel}</span>
                <textarea
                  required
                  className="form-textarea"
                  placeholder={t.contact.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              {submitStatus === 'success' && (
                <p className="form-feedback" role="status">
                  {t.contact.successMessage}
                </p>
              )}

              {submitStatus === 'error' && (
                <div className="form-feedback form-feedback-error" role="alert">
                  <p>{t.contact.errorMessage}</p>
                  <a href={mailtoHref} className="form-fallback-link">
                    {t.contact.mailtoFallbackLabel} ↗
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary form-submit"
                disabled={submitStatus === 'submitting'}
              >
                <span>
                  {submitStatus === 'submitting'
                    ? t.contact.submittingLabel
                    : t.contact.submitLabel}
                </span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="section-dark site-footer">
        <div className="section-inner footer-inner">
          <div className="footer-top">
            <div className="footer-identity">
              <img
                src="./assets/mkr-logo-nav.svg"
                alt="MKR"
                className="brand-logo-img"
              />
              <p className="footer-slogan">{t.footer.slogan}</p>
            </div>

            <div className="footer-links">
              <button
                type="button"
                className="footer-link"
                onClick={() => scrollToSection('servicos')}
              >
                {t.nav.services}
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => scrollToSection('portfolio')}
              >
                {t.nav.portfolio}
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => scrollToSection('processo')}
              >
                {t.nav.process}
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => scrollToSection('contato')}
              >
                {t.nav.contact}
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy">{t.footer.copyright}</span>
            <button
              type="button"
              className="back-to-top"
              onClick={scrollToTop}
            >
              {t.footer.backToTop}
            </button>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        closeLabel={t.portfolio.closeLabel}
        ctaLabel={t.portfolio.modalCtaLabel}
        onClose={() => setSelectedProject(null)}
        onRequestProject={handleRequestProject}
      />
    </div>
  );
}
