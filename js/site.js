(function () {
  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);

  function applyTheme(theme) {
    const selected = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = selected;
    const toggle = $('#themeToggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(selected === 'dark'));
      toggle.setAttribute('aria-label', selected === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.title = selected === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = selected === 'dark' ? '#211d27' : '#fcf8f1';
  }

  function initTheme() {
    let saved;
    try { saved = localStorage.getItem('portfolio-theme'); } catch {}
    const initial = saved === 'dark' || saved === 'light'
      ? saved
      : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initial);
    $('#themeToggle')?.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('portfolio-theme', next); } catch {}
    });
  }

  function initNavigation() {
    const menu = $('#menuToggle');
    const nav = $('#mainNav');
    if (!menu || !nav) return;
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }));
  }

  function populateConfig() {
    $('#aboutName')?.replaceChildren(document.createTextNode(config.name || 'Your Name'));
    $('#footerName')?.replaceChildren(document.createTextNode(config.name || 'Your Name'));
    $('#year')?.replaceChildren(document.createTextNode(String(new Date().getFullYear())));
    const email = $('#emailLink');
    if (email && config.email) email.href = `mailto:${config.email}`;
    const linkedin = $('#linkedinLink');
    if (linkedin && config.linkedin) linkedin.href = config.linkedin;
  }

  function isUsableUrl(value) {
    return typeof value === 'string' && /^(https?:\/\/|assets\/|\.\/|\.\.\/)/i.test(value.trim());
  }

  function initSheetPreview() {
    $('#openSheetBtn')?.addEventListener('click', () => {
      const source = $('#openSheetBtn img')?.getAttribute('src');
      if (source && isUsableUrl(source)) window.open(source, '_blank', 'noopener');
    });
  }

  // Keep the current starter behavior safe until the owner adds a real CV file.
  function initResumeReminder() {
    $('#resumeLink')?.addEventListener('click', event => {
      event.preventDefault();
      window.alert('Add your CV as assets/documents/resume.pdf, then remove this reminder handler in js/site.js to activate the Resume button.');
    });
  }

  window.PortfolioSite = { applyTheme, isUsableUrl };
  initTheme();
  initNavigation();
  populateConfig();
  initSheetPreview();
  initResumeReminder();
  if (window.lucide) window.lucide.createIcons();
})();
