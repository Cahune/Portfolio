/* =============================
   EDIT YOUR PORTFOLIO DETAILS
   ============================= */
const CONFIG = {
  name: 'Your Name',
  email: 'hello@example.com',
  linkedin: 'https://www.linkedin.com/'
};

const CASE_STUDIES = {
  qa: {
    label: 'GAME TESTER / QA',
    title: 'Game Quality Assurance',
    summary: 'A suggested outline for presenting real QA work. Replace every example with your own responsibilities, evidence and verified outcomes.',
    sections: [
      ['01 / Context', 'What game and platform did you test? What was the release stage? What features were in scope?'],
      ['02 / My responsibilities', 'Test planning, test case design, exploratory testing, defect reporting, regression and release checks. Only keep tasks you actually completed.'],
      ['03 / Evidence to include', 'Anonymized test plan, 2–3 noteworthy bug reports, reproduction steps, regression checklist and permitted screenshots.'],
      ['04 / Outcome & reflection', 'Describe the impact you can verify, decisions you influenced and how your testing process improved. Do not invent metrics.']
    ]
  },
  design: {
    label: 'GAME DESIGN',
    title: 'Gameplay & Systems Design',
    summary: 'A reusable structure to showcase how you translate a gameplay goal into a tested and refined game system.',
    sections: [
      ['01 / Design challenge', 'Explain the player problem, target audience, constraints and desired gameplay experience.'],
      ['02 / My design contribution', 'Core loop, level progression, mechanics, economy balancing and/or GDD sections you authored.'],
      ['03 / Evidence to include', 'Flowcharts, feature specifications, balancing sheets, prototypes and before/after iterations.'],
      ['04 / Outcome & reflection', 'Summarize playtesting feedback, design tradeoffs and results supported by real evidence.']
    ]
  },
  feature: {
    label: 'GAME DESIGN + QA',
    title: 'Feature Design & QA Validation',
    summary: 'A cross-functional sample project: design a Daily Reward feature, then test it as if it were going into production.',
    sections: [
      ['01 / Feature requirements', 'Design a reward calendar, eligibility rules, streak handling, claim timing and player feedback.'],
      ['02 / Design deliverables', 'Feature spec, reward table, user flow, state diagram and economy considerations.'],
      ['03 / QA deliverables', 'Test cases for claims, server time, offline behavior, time zones, repeated rewards and device changes.'],
      ['04 / Validation', 'Describe what you tested and learned. If it is a portfolio exercise, clearly identify it as a personal case study.']
    ]
  },
  ads: {
    label: 'ADS MONETIZATION · PERSONAL STUDY',
    title: 'Rewarded Ads Monetization',
    summary: 'A personal case study exploring player-friendly ad placements, revenue metrics and a testable optimization hypothesis.',
    sections: [
      ['01 / Monetization concept', 'Map rewarded ad opportunities such as revive, bonus coins or reward multipliers without interrupting play.'],
      ['02 / Key metrics', 'eCPM, Ads ARPDAU, rewarded viewer rate, impressions per DAU, fill/match rate and retention guardrails.'],
      ['03 / Simulated analysis', 'Create a Google Sheets revenue model. Label synthetic data as simulated and state its limitations.'],
      ['04 / A/B test plan', 'Define control and treatment, randomization, primary revenue KPI, retention guardrails and decision criteria.']
    ]
  }
};

const $ = (sel) => document.querySelector(sel);
if (window.lucide) window.lucide.createIcons();
const themeToggle = $('#themeToggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let preferredTheme;
try { preferredTheme = localStorage.getItem('portfolio-theme'); } catch {}
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#211d27' : '#fcf8f1';
}
applyTheme(document.documentElement.dataset.theme);
themeToggle.addEventListener('click', () => {
  preferredTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(preferredTheme);
  try { localStorage.setItem('portfolio-theme', preferredTheme); } catch {}
});
systemTheme.addEventListener('change', event => {
  if (preferredTheme !== 'light' && preferredTheme !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
});
$('#aboutName').textContent = CONFIG.name;
$('#footerName').textContent = CONFIG.name;
$('#year').textContent = new Date().getFullYear();
$('#emailLink').href = `mailto:${CONFIG.email}`;
$('#linkedinLink').href = CONFIG.linkedin;

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.project-card')];
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filters.forEach(b => { const active=b===button; b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active)); });
  let visible = 0;
  cards.forEach(card => { const show=selected==='all'||card.dataset.categories.split(' ').includes(selected); card.hidden=!show; if(show) visible++; });
  $('#projectCount').textContent=`Showing ${visible} project${visible===1?'':'s'}`;
}));

const dialog = $('#projectDialog');
let previousFocus;
function openProject(id){
  const data = CASE_STUDIES[id]; if(!data)return;
  previousFocus=document.activeElement;
  $('#dialogLabel').textContent=data.label;
  $('#dialogTitle').textContent=data.title;
  $('#dialogSummary').textContent=data.summary;
  const container=$('#dialogBody');container.replaceChildren();
  data.sections.forEach(([title,copy])=>{const section=document.createElement('section');section.className='dialog-box';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=copy;section.append(h,p);container.appendChild(section);});
  dialog.showModal();
}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.open)));
function closeProject(){dialog.close();previousFocus?.focus();}
$('#closeDialog').addEventListener('click',closeProject);
$('#dialogDone').addEventListener('click',closeProject);
dialog.addEventListener('click',e=>{if(e.target===dialog)closeProject()});
const menu=$('#menuToggle');const nav=$('#mainNav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));

// Keep the Resume link visible, but explain the missing file on click.
$('#resumeLink').addEventListener('click',e=>{
  e.preventDefault();
  alert('Add your CV as assets/resume.pdf, then remove this click handler at the end of script.js to activate the Resume button.');
});
