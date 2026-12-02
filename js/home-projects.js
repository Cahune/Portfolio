(function () {
  const grid = document.querySelector('#featuredProjectGrid');
  const projects = window.PORTFOLIO_PROJECTS || [];
  const cards = window.PortfolioProjectCards;
  if (!grid || !cards) return;

  const featuredSlugs = ['run-from-tsunami', 'qa', 'design', 'ads'];
  grid.innerHTML = featuredSlugs
    .map(slug => projects.find(project => project.slug === slug))
    .filter(Boolean)
    .map(project => cards.cardMarkup(project))
    .join('');
})();
