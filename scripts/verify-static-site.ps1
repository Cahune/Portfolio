$ErrorActionPreference = 'Stop'
$failures = @()

function Assert-Condition([bool]$condition, [string]$message) {
  if (-not $condition) { $script:failures += $message }
}

$required = @('index.html', 'projects.html', 'project.html', 'css/styles.css', 'js/config.js', 'js/site.js', 'js/projects-page.js', 'js/project-detail.js', 'data/projects.js')
foreach ($path in $required) { Assert-Condition (Test-Path $path) "Missing required file: $path" }

$index = Get-Content -Raw 'index.html'
$projectsPage = Get-Content -Raw 'projects.html'
$detailPage = Get-Content -Raw 'project.html'
$data = Get-Content -Raw 'data/projects.js'

Assert-Condition ($index -match 'css/styles\.css') 'index.html does not reference css/styles.css'
Assert-Condition ($index -match 'js/config\.js' -and $index -match 'js/site\.js') 'index.html is missing shared scripts'
Assert-Condition ($index -match 'featuredProjectGrid' -and $index -match 'js/home-projects\.js') 'index.html is missing featured project rendering'
Assert-Condition ($projectsPage -match 'data/projects\.js' -and $projectsPage -match 'js/projects-page\.js') 'projects.html is missing project data or page renderer'
Assert-Condition ($detailPage -match 'data/projects\.js' -and $detailPage -match 'js/project-detail\.js') 'project.html is missing project data or detail renderer'
Assert-Condition ($data -match "slug: 'qa'" -and $data -match "slug: 'design'" -and $data -match "slug: 'feature'" -and $data -match "slug: 'ads'") 'Expected project slugs are missing'
foreach ($key in @('context', 'contributions', 'challenges', 'process', 'evidence', 'results', 'lessonsLearned')) { Assert-Condition ($data -match "${key}:") "Project section key is missing: $key" }
Assert-Condition (-not (Test-Path 'styles.css')) 'Root styles.css should have been moved to css/styles.css'
Assert-Condition (-not (Test-Path 'script.js')) 'Root script.js should have been split into js files'

if ($failures.Count) {
  $failures | ForEach-Object { Write-Output "FAIL: $_" }
  exit 1
}
Write-Output "PASS: static site structure, references and project data verified ($($required.Count) required files)"
