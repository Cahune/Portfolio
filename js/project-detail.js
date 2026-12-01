(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const root = document.querySelector('#projectDetail');
  const site = window.PortfolioSite || {};
  const sectionLabels = { context: 'Context', contributions: 'My Contributions', challenges: 'Challenges', process: 'Process', evidence: 'Evidence', results: 'Results', lessonsLearned: 'Lessons Learned' };

  function textBlocks(value) {
    const blocks = Array.isArray(value) ? value : [value];
    return blocks.filter(Boolean).map(item => `<p>${item}</p>`).join('');
  }

  function resourceMarkup(resources = {}) {
    const blocks = [];
    const images = Array.isArray(resources.images) ? resources.images.filter(image => image && site.isUsableUrl?.(image.src)) : [];
    if (images.length) blocks.push(`<section class="detail-resource resource-gallery"><h2>Images</h2><div class="resource-images">${images.map(image => `<figure><img src="${image.src}" alt="${image.alt || ''}" loading="lazy"><figcaption>${image.caption || ''}</figcaption></figure>`).join('')}</div></section>`);
    [['youtube', 'YouTube', 'Watch video'], ['googleSheets', 'Google Sheets', 'Open sheet'], ['gdd', 'GDD', 'Open document']].forEach(([key, label, action]) => {
      const resource = resources[key];
      if (resource && site.isUsableUrl?.(resource.url)) blocks.push(`<section class="detail-resource"><span class="resource-label">${label}</span><h2>${resource.title || label}</h2><a class="btn btn-secondary" href="${resource.url}" target="_blank" rel="noopener">${action} ↗</a></section>`);
    });
    return blocks.length ? `<section class="detail-resources" aria-labelledby="resources-title"><div class="section-heading"><div><p class="kicker">PROJECT MATERIALS</p><h2 id="resources-title">Evidence &amp; <span class="scribble">resources.</span></h2></div><p>Only resources with a real link are shown.</p></div><div class="resource-grid">${blocks.join('')}</div></section>` : '';
  }

  function render(project) {
    document.title = `${project.title} — Playful Studio`;
    const sectionMarkup = Object.entries(sectionLabels).map(([key, label]) => `<section class="detail-section"><p class="kicker">${label.toUpperCase()}</p><h2>${label}</h2><div class="detail-copy">${textBlocks(project.sections?.[key])}</div></section>`).join('');
    root.innerHTML = `<a class="back-link" href="projects.html">← Back to projects</a><header class="detail-hero"><div><span class="dialog-tag">${project.label}</span><h1>${project.title}</h1><p class="detail-summary">${project.summary}</p><span class="status-badge">${project.status === 'verified' ? 'Verified project' : project.status === 'personal-study' ? 'Personal study' : 'Template structure'}</span></div><div class="detail-art project-art ${project.coverClass}">${project.coverClass === 'art-qa' ? '✓' : project.coverClass === 'art-design' ? '✦' : project.coverClass === 'art-feature' ? '★' : '▶'}</div></header><div class="detail-sections">${sectionMarkup}</div>${resourceMarkup(project.resources)}<div class="detail-footer"><a class="btn btn-primary" href="projects.html">Back to projects ↑</a></div>`;
  }

  function renderNotFound() {
    root.innerHTML = '<section class="not-found"><p class="kicker">PROJECT NOT FOUND</p><h1>This case study is not available yet.</h1><p>Choose a project from the library to explore its reusable detail structure.</p><a class="btn btn-primary" href="projects.html">Browse projects ↗</a></section>';
  }

  const id = new URLSearchParams(window.location.search).get('id');
  const project = projects.find(item => item.slug === id);
  if (project) render(project); else renderNotFound();
  window.PortfolioProjectDetail = { render, renderNotFound };
})();
