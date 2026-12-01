window.PORTFOLIO_PROJECTS = [
  {
    slug: 'qa',
    label: 'GAME TESTER / QA',
    title: 'Game Quality Assurance',
    summary: 'A reusable case-study structure for presenting verified QA work without inventing project details.',
    categories: ['qa'],
    status: 'template',
    coverClass: 'art-qa',
    sections: {
      context: ['What game and platform did you test? What was the release stage? What features were in scope?'],
      contributions: ['Test planning, test case design, exploratory testing, defect reporting, regression and release checks. Keep only responsibilities you actually completed.'],
      challenges: ['Describe the hardest quality risk, ambiguous requirement, or recurring defect you had to clarify.'],
      process: ['Show how you moved from requirements to test coverage, reproduction, triage, regression and release confidence.'],
      evidence: ['Add an anonymized test plan, noteworthy bug reports, reproduction steps, regression checklist and permitted screenshots.'],
      results: ['Describe only impact you can verify, such as resolved defects, clearer acceptance criteria, or a documented release decision. Do not invent metrics.'],
      lessonsLearned: ['Reflect on what the testing process taught you and what you would improve in the next cycle.']
    },
    resources: { images: [], youtube: null, googleSheets: null, gdd: null }
  },
  {
    slug: 'design',
    label: 'GAME DESIGN',
    title: 'Gameplay & Systems Design',
    summary: 'A reusable structure for showing how a gameplay goal becomes a clear, testable and refined system.',
    categories: ['design'],
    status: 'template',
    coverClass: 'art-design',
    sections: {
      context: ['Explain the player problem, target audience, constraints and desired gameplay experience.'],
      contributions: ['Describe the mechanics, level progression, economy balancing and GDD sections you authored.'],
      challenges: ['Describe the design tradeoff or constraint that most affected the player experience.'],
      process: ['Show research, ideation, specification, prototyping, playtesting and iteration in the order you actually followed.'],
      evidence: ['Add flowcharts, feature specifications, balancing sheets, prototypes and before/after iterations.'],
      results: ['Summarize playtesting feedback, design decisions and results supported by real evidence.'],
      lessonsLearned: ['Record the design principle or working habit you would carry into the next feature.']
    },
    resources: { images: [], youtube: null, googleSheets: null, gdd: null }
  },
  {
    slug: 'feature',
    label: 'GAME DESIGN + QA',
    title: 'Feature Design & QA Validation',
    summary: 'A cross-functional portfolio exercise: design a Daily Reward feature, then validate it as if it were going into production.',
    categories: ['design', 'qa'],
    status: 'personal-study',
    coverClass: 'art-feature',
    sections: {
      context: ['Define the feature goal, intended player behavior, platform and constraints. Clearly identify whether this is a personal study or professional work.'],
      contributions: ['Feature spec, reward table, user flow, state diagram, economy considerations and the QA coverage you created.'],
      challenges: ['Consider eligibility rules, streak handling, claim timing, offline behavior, time zones and repeated rewards.'],
      process: ['Move from requirements and state modeling to design review, test-case writing, exploratory testing and iteration.'],
      evidence: ['Add the feature specification, reward table, test cases, state diagram, permitted screenshots or a linked sheet.'],
      results: ['Describe what you validated and learned. If you use synthetic data, label it as simulated and state its limitations.'],
      lessonsLearned: ['Explain how combining design and QA changed the feature or your approach to edge cases.']
    },
    resources: {
      images: [{ src: 'assets/images/Sheet.webp', alt: 'Design and QA sheet', caption: 'Current portfolio asset; replace with verified evidence when available.' }],
      youtube: null,
      googleSheets: null,
      gdd: null
    }
  },
  {
    slug: 'ads',
    label: 'ADS MONETIZATION · PERSONAL STUDY',
    title: 'Rewarded Ads Monetization',
    summary: 'A personal case study exploring player-friendly ad placements, revenue metrics and a testable optimization hypothesis.',
    categories: ['ads'],
    status: 'personal-study',
    coverClass: 'art-ads',
    sections: {
      context: ['Describe the game loop, player moment and monetization question. Keep this clearly marked as a personal study until commercial evidence exists.'],
      contributions: ['Rewarded ad placement concepts such as revive, bonus coins or reward multipliers, plus the analysis and test plan you created.'],
      challenges: ['Balance player experience, ad frequency, reward value and measurable business impact without interrupting play.'],
      process: ['Map ad opportunities, define metrics, build a model, form a hypothesis and specify control, treatment and guardrails.'],
      evidence: ['Add a labelled Google Sheets model, placement map, metric definitions and experiment plan. Synthetic data must be labelled simulated.'],
      results: ['Report only observed results from your own analysis. Do not present simulated revenue or retention as production outcomes.'],
      lessonsLearned: ['Reflect on what you learned about player-friendly monetization and what evidence you still need.']
    },
    resources: { images: [], youtube: null, googleSheets: null, gdd: null }
  }
];
