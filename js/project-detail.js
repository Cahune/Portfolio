(function () {
  'use strict';
  const projects = window.PORTFOLIO_PROJECTS || [];
  const root = document.querySelector('#projectDetail');
  const site = window.PortfolioSite || {};
  if (!root) return;

  const sectionLabels = {
    context: 'Context', contributions: 'My Contributions', challenges: 'Challenges',
    process: 'Process', evidence: 'Evidence', results: 'Results', lessonsLearned: 'Lessons Learned'
  };
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const safeUrl = url => {
    if (!url || typeof url !== 'string') return false;
    try {
      const parsed = new URL(url, window.location.href);
      return ['https:', 'http:'].includes(parsed.protocol) || (!url.includes(':') && !url.startsWith('//'));
    } catch { return false; }
  };
  const statusText = status => ({
    verified: 'Verified project', documented: 'Documented case study',
    'personal-study': 'Personal study', template: 'Template structure'
  })[status] || 'Case study';
  function textBlocks(value) {
    const blocks = Array.isArray(value) ? value : [value];
    return blocks.filter(Boolean).map(item => `<p>${escapeHTML(item)}</p>`).join('');
  }
  function resourceMarkup(resources = {}) {
    const blocks = [];
    const images = Array.isArray(resources.images) ? resources.images.filter(image => image && safeUrl(image.src)) : [];
    if (images.length) blocks.push(`<section class="detail-resource resource-gallery"><h2>Images</h2><div class="resource-images">${images.map(image => `<figure><img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt || '')}" loading="lazy"><figcaption>${escapeHTML(image.caption || '')}</figcaption></figure>`).join('')}</div></section>`);
    [['youtube', 'YouTube', 'Watch video'], ['googleSheets', 'Google Sheets', 'Open sheet'], ['gdd', 'GDD', 'Open document']].forEach(([key, label, action]) => {
      const resource = resources[key];
      if (resource && safeUrl(resource.url)) blocks.push(`<section class="detail-resource"><span class="resource-label">${label}</span><h2>${escapeHTML(resource.title || label)}</h2><a class="btn btn-secondary" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">${action} ↗</a></section>`);
    });
    return blocks.length ? `<section class="detail-resources" aria-labelledby="resources-title"><div class="section-heading"><div><p class="kicker">PROJECT MATERIALS</p><h2 id="resources-title">Evidence &amp; <span class="scribble">resources.</span></h2></div><p>Only available resources are linked.</p></div><div class="resource-grid">${blocks.join('')}</div></section>` : '';
  }
  function overviewMarkup(project) {
    if (!project.overview) return '';
    const entries = [['Role', project.overview.role], ['Genre', project.overview.genre], ['Platform', project.overview.platform], ['QA Scope', project.overview.scope]];
    return `<section class="case-overview" aria-label="Project overview">${entries.filter(([,v]) => v).map(([k,v]) => `<div class="case-overview-card"><span class="case-overview-label">${escapeHTML(k)}</span><strong class="case-overview-value">${escapeHTML(v)}</strong></div>`).join('')}</section>`;
  }
  function statsMarkup(project) {
    if (!project.stats?.length) return '';
    return `<section class="case-stat-wrap"><p class="kicker">DOCUMENTED QA RESULTS</p><div class="case-stats">${project.stats.map(s => `<div class="case-stat-card"><strong>${escapeHTML(s.value)}</strong><span>${escapeHTML(s.label)}</span></div>`).join('')}</div><p class="case-disclaimer">Counts are recorded workbook results, not a verified claim of individual ownership or release quality.</p></section>`;
  }
  function examplesMarkup(project) {
    if (!project.sampleCases?.length) return '';
    return `<section class="detail-section"><p class="kicker">SELECTED TEST CASES</p><h2>Example validation scenarios</h2><div class="case-examples">${project.sampleCases.map(t => `<article class="case-example"><div class="case-example-top"><span>${escapeHTML(t.id)}</span><b class="case-result ${t.result.toLowerCase()}">${escapeHTML(t.result)}</b></div><h3>${escapeHTML(t.feature)}</h3><p><strong>Expected:</strong> ${escapeHTML(t.expected)}</p></article>`).join('')}</div></section>`;
  }
  function findingsMarkup(project) {
    if (!project.findings?.length) return '';
    return `<section class="detail-section"><p class="kicker">QA FINDINGS & GAME ANALYSIS</p><h2>Notable observations</h2><div class="case-findings">${project.findings.map(f => `<article class="case-finding"><span class="case-finding-label">${f.type === 'issue' ? 'Recorded issue' : 'Game analysis'}</span><h3>${escapeHTML(f.title)}</h3><p>${escapeHTML(f.description)}</p></article>`).join('')}</div></section>`;
  }
  function storeMarkup(project) {
    if (!project.store) return '';
    const stores = [
      { label: 'Google Play', url: project.store.googlePlay },
      { label: 'App Store', url: project.store.appStore }
    ].filter(s => safeUrl(s.url) && /^https?:\/\//i.test(s.url));
    return `<section class="case-store"><div><p class="kicker">PLAY THE GAME</p><h2>Game on Store</h2><p>Explore the official game listing and gameplay details.</p></div><div class="case-store-actions">${stores.length ? stores.map(s => `<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="${escapeHTML(s.url)}">${escapeHTML(s.label)} ↗</a>`).join('') : `<span class="case-coming-soon">Official store links to be added</span>`}</div></section>`;
  }
  function render(project) {
    document.title = `${project.title} — Playful Studio`;
    const sectionMarkup = Object.entries(sectionLabels).map(([key, label]) => `<section class="detail-section"><h2>${label}</h2><div class="detail-copy">${textBlocks(project.sections?.[key])}</div></section>`).join('');
    const artSymbol = ({ 'art-qa': '✓', 'art-design': '✦', 'art-feature': '★' })[project.coverClass] || '▶';
    root.innerHTML = `<a class="back-link" href="projects.html">← Back to projects</a><header class="detail-hero"><div><span class="dialog-tag">${escapeHTML(project.label)}</span><h1>${escapeHTML(project.title)}</h1><p class="detail-summary">${escapeHTML(project.summary)}</p><span class="status-badge">${statusText(project.status)}</span></div><div class="detail-art project-art ${escapeHTML(project.coverClass)}">${artSymbol}</div></header>${overviewMarkup(project)}${statsMarkup(project)}<div class="detail-sections">${sectionMarkup}</div>${examplesMarkup(project)}${findingsMarkup(project)}${storeMarkup(project)}${resourceMarkup(project.resources)}<div class="detail-footer"><a class="btn btn-primary" href="projects.html">Back to projects ↑</a></div>`;
  }
  function renderNotFound() {
    root.innerHTML = '<section class="not-found"><p class="kicker">PROJECT NOT FOUND</p><h1>This case study is not available yet.</h1><p>Choose a project from the library.</p><a class="btn btn-primary" href="projects.html">Browse projects ↗</a></section>';
  }
  const id = new URLSearchParams(window.location.search).get('id');
  const project = projects.find(item => item.slug === id);
  if (project) render(project); else renderNotFound();
  window.PortfolioProjectDetail = { render, renderNotFound };
})();
