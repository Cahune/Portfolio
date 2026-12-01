# Playful Game Studio — Portfolio

A buildless, responsive HTML/CSS/JavaScript portfolio for Game QA, Game Design and Ads Monetization. The site keeps the existing playful pastel visual language, dark mode, responsive navigation and static-hosting workflow.

## Run in VS Code

No Node.js, npm, backend, database or framework is required.

1. Open this folder in VS Code.
2. Install the **Live Server** extension, or open `index.html` directly in a browser.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Visit `projects.html`, then open a detail page such as `project.html?id=qa`.

Google Fonts and the optional Lucide icons use CDN URLs. The page still falls back to system fonts when offline.

## Structure

```text
index.html              landing page
projects.html           filterable project index
project.html?id=<slug>  reusable project detail template
assets/images/          portfolio images
assets/documents/       resume, GDD and downloadable documents
css/styles.css          shared visual system and responsive rules
js/config.js             personal/contact configuration
js/site.js               shared theme, navigation and asset behavior
js/projects-page.js      project card renderer and filters
js/home-projects.js       three featured project cards on the landing page
js/project-detail.js     detail-page renderer
data/projects.js         canonical project content
scripts/                 local verification scripts
```

## Customize safely

1. Edit `js/config.js` for your name, email and LinkedIn URL.
2. Edit `data/projects.js` to add or update projects. Use a unique `slug`, one or more categories (`qa`, `design`, `ads`), and keep the seven section keys: `context`, `contributions`, `challenges`, `process`, `evidence`, `results`, and `lessonsLearned`.
3. Add images under `assets/images/` and use relative paths such as `assets/images/example.webp`.
4. Add a YouTube, Google Sheets or GDD URL to a project's `resources` object. A resource with no usable URL is intentionally hidden.
5. Add the real CV at `assets/documents/resume.pdf` before using the Resume link.

Do not publish company-confidential screenshots, private documents or unverifiable claims. The current project records are templates or personal studies where verified work information is not present; replace them with your own evidence and results.

## Publish on Netlify

### Drag and drop

1. Sign in to Netlify and open **Add new site → Deploy manually**.
2. Drag this project folder into the deploy area.
3. Open the generated URL and test `projects.html` and a direct `project.html?id=qa` URL.

### Git deployment

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Netlify choose **Add new site → Import an existing project**.
3. Select the repository.
4. Leave **Build command** empty and set the publish directory to `.` (the repository root).

## Publish on Vercel

1. Import the repository in Vercel.
2. Keep the framework preset as **Other**.
3. Leave the build command empty and use `.` as the output/static directory when prompted.
4. Deploy. Because this is a static site, Vercel serves the HTML files directly.

## Verification

Run the read-only static checks from PowerShell:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\verify-static-site.ps1
```

Then open the site in a browser and check desktop and narrow mobile layouts, filter counts, direct project URLs, the unknown project state, theme toggle, mobile navigation and resource visibility.
