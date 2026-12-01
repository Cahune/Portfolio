# Portfolio Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the existing Playful Game Studio portfolio into a dependency-free, data-driven static multi-page site while preserving its current visual identity and functionality.

**Architecture:** Keep `index.html` as the landing page, add `projects.html` for a data-rendered filterable project index, and add `project.html?id=<slug>` as the shared detail template. Store canonical project content in `data/projects.js`, shared behavior in focused files under `js/`, and move the existing stylesheet to `css/styles.css`.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, optional Lucide CDN, static hosting only.

**Spec:** `docs/superpowers/specs/2026-12-01-portfolio-refactor-design.md`

## Global Constraints

- Preserve the Playful Game Studio visual identity, pastel palette, dark mode, responsive behavior, project filtering, contact links, and existing image interactions.
- No backend, database, build pipeline, framework, CMS, or authentication.
- Do not invent project experience, metrics, client names, screenshots, or outcomes.
- Render resource blocks only when a usable URL exists.
- Keep the site openable from VS Code without Node.js.
- Use relative paths so local files and static hosting subpaths work.

## Review Focus

- Directly opening `project.html` without `id` or with an unknown slug should show an accessible not-found state instead of throwing.
- A project with missing image, YouTube, Google Sheets, or GDD links should omit only those resource blocks.
- Filter buttons must update both card visibility and result count, including zero-result states.
- Mobile navigation and project detail layout must remain usable at narrow widths.
- Existing uncommitted CSS changes must not be discarded while moving the stylesheet.

### Task 1: Establish the static file structure and shared configuration

**Files:**
- Create: `css/styles.css`
- Create: `js/config.js`
- Create: `js/site.js`
- Create: `data/projects.js`
- Create: `assets/documents/.gitkeep`
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `script.js`

**Interfaces:**
- `window.PORTFOLIO_CONFIG = { name, email, linkedin }` is consumed by all pages.
- `window.PORTFOLIO_PROJECTS = [...]` is consumed by `projects-page.js` and `project-detail.js`.
- `window.PortfolioSite` exposes shared theme, navigation, URL/resource helpers, and lightbox setup.

- [ ] Move the existing stylesheet to `css/styles.css` without changing visual rules, preserving current uncommitted edits.
- [ ] Move personal/contact configuration into `js/config.js` and replace hard-coded runtime config reads with `window.PORTFOLIO_CONFIG`.
- [ ] Move the four existing case-study records into `data/projects.js`, expanding each record to include Context, My Contributions, Challenges, Process, Evidence, Results, Lessons Learned, and optional resources.
- [ ] Create `js/site.js` for theme persistence, shared navigation, footer/contact population, safe URL checks, and existing image-sheet behavior.
- [ ] Update `index.html` asset/script paths and convert its projects preview links to `projects.html`; keep the existing sections and copy intact.
- [ ] Remove old inline project-data and shared behavior from root `script.js` after the new files are wired.

### Task 2: Build the data-driven project index

**Files:**
- Create: `projects.html`
- Create: `js/projects-page.js`
- Modify: `css/styles.css`

**Interfaces:**
- `window.PortfolioProjectsPage.renderProjects(projects, selectedCategory)` renders cards into `#projectGrid`.
- `window.PortfolioProjectsPage.applyFilter(category)` updates card visibility, active button state, count, and empty state.

- [ ] Create `projects.html` with the shared header/footer, page heading, filter group, `#projectGrid`, count, and empty state placeholders.
- [ ] Implement `js/projects-page.js` to render cards from `window.PORTFOLIO_PROJECTS`, linking each card to `project.html?id=<slug>`.
- [ ] Preserve the current illustration classes and pastel card treatment; keep project cards accessible as semantic articles with keyboard-focusable links.
- [ ] Add filters for All, Game QA, Game Design, and Ads Monetization, including project counts and a zero-result message.
- [ ] Add query-string filter support so `projects.html?category=qa|design|ads` opens with that filter selected.

### Task 3: Build the reusable project detail template

**Files:**
- Create: `project.html`
- Create: `js/project-detail.js`
- Modify: `css/styles.css`

**Interfaces:**
- `window.PortfolioProjectDetail.render(project)` renders the full project page.
- `window.PortfolioProjectDetail.renderNotFound()` renders the unknown/missing project state.

- [ ] Create `project.html` with a reusable shell containing project header, all seven case-study sections, resource area, and related navigation.
- [ ] Implement query parsing for `id`, project lookup, and not-found rendering without uncaught exceptions.
- [ ] Render Context, My Contributions, Challenges, Process, Evidence, Results, and Lessons Learned from data rather than inline copy.
- [ ] Render image galleries, YouTube links, Google Sheets links, and GDD links only when URLs pass the shared safe-link helper.
- [ ] Preserve resource captions/alt text and add accessible external-link labels.
- [ ] Add responsive detail styles, readable long-form content, and a back-to-projects link.

### Task 4: Update documentation and deployment-ready paths

**Files:**
- Modify: `README.md`
- Modify: `index.html`
- Modify: `projects.html`
- Modify: `project.html`

- [ ] Document the final folder structure and where to edit personal configuration, project data, images, documents, and links.
- [ ] Document VS Code Live Server and direct browser opening.
- [ ] Document Netlify drag-and-drop/Git deployment and Vercel static deployment with the project root as the output directory.
- [ ] Explain that absent resource links are intentionally hidden and that all project outcomes must be replaced with verified information.
- [ ] Check every page uses the same relative asset paths and navigation links.

### Task 5: Verify behavior, responsive layout, and paths

**Files:**
- Create: `scripts/verify-static-site.ps1`

- [ ] Add a read-only PowerShell verification script that checks required files, page script references, project slugs, detail section keys, and absence of root path references.
- [ ] Run the script and fix every reported error.
- [ ] Start a local static server if available and smoke-test home, project index, each project detail URL, missing/unknown project URL, and category query filters.
- [ ] Check desktop and narrow mobile layouts, keyboard focus, mobile menu, dark mode, project links, image behavior, and hidden missing resources in a real browser when available.
- [ ] Run `git diff --check` and inspect `git status --short`; report any remaining intentional risk without claiming unsupported results.
