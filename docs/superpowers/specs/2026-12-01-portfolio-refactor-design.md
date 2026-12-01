# Portfolio Refactor Design

Date: 2026-12-01

## Intent

Refactor the existing Playful Game Studio portfolio into a maintainable, buildless static website while preserving its current visual identity, pastel palette, dark mode, responsive layout, project filters, contact links, and existing image interactions.

The portfolio should make it easy to add a verified project without editing repeated HTML markup. Project content must remain factual: the repository will keep clearly labelled templates/placeholders where the current project information is not available.

## Goals

- Keep the existing Playful Game Studio look and current client-side functionality.
- Separate pages, assets, CSS, JavaScript, and project data.
- Provide a project index with filters for Game QA, Game Design, and Ads Monetization.
- Provide one reusable project detail template addressable by `project.html?id=<slug>`.
- Store every project as data with Context, My Contributions, Challenges, Process, Evidence, Results, and Lessons Learned.
- Render image, YouTube, Google Sheets, and GDD resources only when a valid link exists.
- Support opening locally in VS Code without Node.js, a backend, a database, or a framework.
- Document VS Code, Netlify, and Vercel deployment paths.

## Non-goals

- No backend, database, build pipeline, framework, CMS, or authentication.
- No invented project experience, metrics, client names, screenshots, or outcomes.
- No visual redesign beyond the minimum changes needed to support multiple pages and the shared template.

## Approaches considered

1. Static multi-page + data-driven — selected. `index.html` remains the landing page, `projects.html` renders the filterable index, and `project.html?id=...` renders every detail page from `data/projects.js`. This is the clearest structure for maintainability, direct links, and static hosting.
2. Single page + hash routing — rejected because direct project URLs and page-level structure would be less clear, while the data/template separation would still be needed.
3. Static site generator/framework — rejected because it adds dependencies and a build step without providing value for this small buildless portfolio.

## Information architecture

```text
index.html                 home / landing page
projects.html              filterable project index
project.html?id=<slug>     reusable project detail template
assets/
  images/                  existing and future image assets
  documents/               optional resume, GDD and downloadable documents
css/
  styles.css               shared visual system and responsive layout
js/
  config.js                editable personal/contact configuration
  projects.js              project data and resource metadata
  site.js                  shared navigation, theme, image lightbox behavior
  projects-page.js         project cards and filters
  project-detail.js        project detail template renderer
data/
  projects.js              canonical project content source
```

The implementation will use one canonical data file under `data/`; the JavaScript file may be loaded as a classic script so the site continues to work when opened directly from disk. The `js/` folder contains behavior only.

## Data contract

Each project record contains:

```js
{
  slug, title, label, summary, categories,
  status, // verified, personal-study, or template
  coverClass,
  sections: {
    context, contributions, challenges, process,
    evidence, results, lessonsLearned
  },
  resources: {
    images: [{ src, alt, caption }],
    youtube: { url, title },
    googleSheets: { url, title },
    gdd: { url, title }
  }
}
```

Section content is represented as plain text or arrays of paragraphs/bullets. Resource blocks are rendered only when their object has a usable URL. Missing URLs produce no empty cards, broken embeds, or placeholder links.

## Page behavior

- `index.html` keeps the current hero, expertise, process, tools, about, and contact sections. Its project preview links to `projects.html`.
- `projects.html` builds project cards from `data/projects.js`, supports All, Game QA, Game Design, and Ads Monetization filters, updates the result count, and shows an accessible empty state if needed.
- `project.html` reads the `id` query parameter, finds the matching project, and renders the shared detail layout. Unknown slugs render a friendly not-found state with a link back to projects.
- Shared navigation uses relative links so it works from local files and static hosting subpaths.
- Theme preference remains in `localStorage`; mobile navigation and reduced-motion support remain available.
- Existing hero images remain under `assets/images/`; existing resume behavior stays safe until a real `assets/documents/resume.pdf` is provided.

## Verification

- Run a local static server when available and check home, project index, every project detail URL, filter counts, not-found behavior, theme toggle, mobile menu, image/resource visibility, and back navigation.
- Check direct file paths and links using repository search and a simple HTTP smoke test.
- Use browser checks at desktop and narrow mobile widths for responsive layout and keyboard focus.
- Update README with VS Code Live Server, Netlify drag-and-drop/Git deployment, and Vercel static deployment instructions.

## Open builder calls

- Preserve the existing copy and template labels unless the current source already supplies verified content.
- Use one shared CSS file after moving it to `css/styles.css` to avoid visual drift across pages.
- Keep the implementation dependency-free apart from the existing optional Lucide CDN icon source.
