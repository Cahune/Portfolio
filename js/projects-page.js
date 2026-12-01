(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const grid = document.querySelector('#projectGrid');
  const count = document.querySelector('#projectCount');
  const empty = document.querySelector('#projectEmpty');
  const allCount = document.querySelector('#allCount');
  const filters = [...document.querySelectorAll('[data-filter]')];

  const categoryLabel = { qa: 'GAME QA', design: 'GAME DESIGN', ads: 'ADS MONETIZATION' };
  const pillClass = { qa: 'qa-pill', design: 'design-pill', ads: 'ads-pill' };

  function artMarkup(project) {
    if (project.coverClass === 'art-qa') return '<div class="art-overline">QA WORKFLOW</div><div class="illustration-clipboard"><div class="clip"></div><div class="checkline">✓ <span></span></div><div class="checkline">✓ <span></span></div><div class="checkline">✓ <span></span></div></div><div class="art-bug">✱</div><div class="art-spark">✦</div>';
    if (project.coverClass === 'art-design') return '<div class="art-overline">GAME SYSTEMS</div><div class="tile tile-one">★</div><div class="tile tile-two">◆</div><div class="tile tile-three">✿</div><div class="route-line"></div><div class="art-label">LEVEL UP!</div>';
    if (project.coverClass === 'art-feature') return '<div class="art-overline">DESIGN × VALIDATE</div><div class="reward-box"><span>DAILY REWARD</span><strong>★</strong><div>DAY 1 ✓ &nbsp; DAY 2 ✓ &nbsp; DAY 3 ?</div></div><div class="feature-sticker">+25 <small>COINS</small></div>';
    return '<div class="art-overline">PLAYER-FRIENDLY GROWTH</div><div class="ad-window"><div class="ad-play">▶</div><strong>WATCH &amp; EARN</strong><span>+100 COINS</span></div><div class="ad-coin coin-one">★</div><div class="ad-coin coin-two">★</div>';
  }

  function cardMarkup(project) {
    const firstCategory = project.categories[0];
    const labels = project.categories.map(category => `<span class="type-pill ${pillClass[category] || ''}">${categoryLabel[category] || category}</span>`).join('');
    return `<article class="project-card"><div class="project-art ${project.coverClass}">${artMarkup(project)}</div><div class="project-info"><div class="project-meta">${labels}<span>${project.status === 'verified' ? 'Verified project' : project.status === 'personal-study' ? 'Personal study' : 'Template structure'}</span></div><h3>${project.title}</h3><p>${project.summary}</p><a class="project-link" href="project.html?id=${encodeURIComponent(project.slug)}">Explore case study <span aria-hidden="true">↗</span></a></div></article>`;
  }

  function renderProjects(selected = 'all') {
    const visible = projects.filter(project => selected === 'all' || project.categories.includes(selected));
    grid.innerHTML = visible.map(cardMarkup).join('');
    count.textContent = `Showing ${visible.length} project${visible.length === 1 ? '' : 's'}`;
    empty.hidden = visible.length > 0;
    if (allCount) allCount.textContent = String(projects.length).padStart(2, '0');
    filters.forEach(button => {
      const active = button.dataset.filter === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  window.PortfolioProjectCards = { cardMarkup };
  if (!grid) return;

  const queryCategory = new URLSearchParams(window.location.search).get('category');
  const initial = ['qa', 'design', 'ads'].includes(queryCategory) ? queryCategory : 'all';
  filters.forEach(button => button.addEventListener('click', () => renderProjects(button.dataset.filter)));
  renderProjects(initial);
})();
