window.PORTFOLIO_PROJECTS = [
  {
    slug: 'run-from-tsunami',
    label: 'GAME TESTER / QA',
    title: 'Run From Tsunami — QA & Gameplay Analysis',
    summary: 'Functional gameplay, UI/UX, localization and ad-integration validation documented across ten workbook tabs.',
    categories: ['qa'],
    status: 'documented',
    coverClass: 'art-qa',
    overview: {
      genre: 'Survival / collection gameplay',
      platform: 'Mobile — confirm platform',
      role: 'Game Tester / QA — confirm actual role',
      scope: 'Gameplay, UI/UX, collections, localization and ad integration',
      source: 'Testcase_Run From Tsunami.xlsx'
    },
    stats: [
      { value: '72', label: 'ID-based test cases' },
      { value: '71', label: 'Pass (ID-based)' },
      { value: '1', label: 'Fail (ID-based)' },
      { value: '11', label: 'Additional ad checks passed' }
    ],
    coverage: [
      { name: 'Player', total: 15, passed: 15, failed: 0 },
      { name: 'Coreloop', total: 6, passed: 6, failed: 0 },
      { name: 'UI/UX', total: 19, passed: 19, failed: 0 },
      { name: 'Settings', total: 3, passed: 3, failed: 0 },
      { name: 'Bag', total: 8, passed: 8, failed: 0 },
      { name: 'Book', total: 13, passed: 13, failed: 0 },
      { name: 'Outfit', total: 7, passed: 7, failed: 0 },
      { name: 'Localization', total: 1, passed: 0, failed: 1 },
      { name: 'Monetization (result rows)', total: 11, passed: 11, failed: 0 }
    ],
    sampleCases: [
      { id: 'Player / TC_05', feature: 'Movement while carrying an object', expected: 'Movement speed decreases when the character carries an item.', result: 'Pass' },
      { id: 'Coreloop / TC_03', feature: 'Player reset on tsunami collision', expected: 'The player returns to the starting area after contact with the tsunami.', result: 'Pass' },
      { id: 'Bag / TC_04', feature: 'Unlock an item after an ad', expected: 'The item unlocks and equips after the ad finishes.', result: 'Pass' },
      { id: 'Localize / TC_01', feature: 'Text spelling accuracy', expected: 'All in-game text is free from spelling errors.', result: 'Fail' }
    ],
    findings: [
      { type: 'issue', title: 'Localization issue recorded', description: 'The localization tab marks TC_01 as Fail and notes “Take your reward”. The workbook does not document a confirmed fix.' },
      { type: 'insight', title: 'Tutorial clarity', description: 'The evaluation sheet observes that the tutorial explains collecting and storing items but may not clearly convey the game’s overall objective.' },
      { type: 'insight', title: 'Gameplay repetition', description: 'The evaluation sheet notes the risk that repeating the same gameplay loop could reduce long-term engagement.' },
      { type: 'insight', title: 'Account-based progression', description: 'The evaluation sheet notes the lack of a menu and account-linked progress saving.' }
    ],
    sections: {
      context: [
        'Run From Tsunami is presented here through a structured QA workbook covering movement, tsunami behavior, collections, settings, localization, advertising and qualitative game evaluation.',
        'The workbook does not specify the test build, device matrix, QA dates or team ownership. These details should be added after confirmation.'
      ],
      contributions: [
        'The attached evidence documents test scenarios, procedures, expected outcomes and recorded results across multiple gameplay systems.',
        'Personal ownership to confirm: which tests you authored, which you executed, bugs you personally reported and any regression checks you performed.'
      ],
      challenges: [
        'Coverage extends beyond simple controls: it includes carrying items, collecting/unlocking content, tsunami escalation and ad-triggered rewards.',
        'A localization check is marked Fail. The evaluation tab also identifies tutorial comprehension and gameplay repetition as potential experience risks.'
      ],
      process: [
        '1. Organize test cases by feature: Player, Coreloop, UIUX, Settings, Bag, Book, Outfit and Localize.',
        '2. Document actions and expected behavior in a repeatable step-by-step format.',
        '3. Record pass/fail outcomes, including HD/FHD/FHD+ UI checks where the sheet provides them.',
        '4. Review ad placements separately in the Monetization worksheet and summarize game-experience observations.'
      ],
      evidence: [
        'Source: Testcase_Run From Tsunami.xlsx (10 worksheets). The counts and sample scenarios shown here are derived from the uploaded workbook.',
        'Add an approved screenshot of a representative test-case table, a gameplay clip and the shareable Google Sheets URL below.'
      ],
      results: [
        'The workbook contains 72 rows with TC_ identifiers: 71 marked Pass and 1 marked Fail. The Monetization tab separately records 11 rows marked Pass.',
        'These are recorded checklist outcomes, not a claim about production release quality, total executions, a fix being shipped or the author’s individual contribution.'
      ],
      lessonsLearned: [
        'The document illustrates how feature-based QA coverage and qualitative gameplay review can complement each other.',
        'Add your own reflections after confirming which investigations, reporting and follow-up actions you personally carried out.'
      ]
    },
    store: {
      googlePlay: '', // Paste the real Google Play game URL here
      appStore: '',   // Paste the real Apple App Store game URL here
      note: 'Official store links can be added after confirming the exact game listing.'
    },
    resources: {
      images: [], // Example: { src: 'assets/images/projects/run-from-tsunami/cover.webp', alt: 'Gameplay', caption: '...' }
      youtube: null, // Example: { title: 'Gameplay footage', url: 'https://www.youtube.com/watch?v=...' }
      googleSheets: { title: 'QA Test Case Workbook', url: 'https://docs.google.com/spreadsheets/d/1x0yQXJx-BmihtuIv5tMvoVS5_lg0CDtcyPAK9zgQoHI/edit?usp=sharing' },
      gdd: null
    }
  },
  {
    slug: 'qa', label: 'GAME TESTER / QA', title: 'Game Quality Assurance',
    summary: 'A reusable case-study structure for presenting verified QA work without inventing project details.',
    categories: ['qa'], status: 'template', coverClass: 'art-qa',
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
    slug: 'design', label: 'GAME DESIGN', title: 'Gameplay & Systems Design',
    summary: 'A reusable structure for showing how a gameplay goal becomes a clear, testable and refined system.',
    categories: ['design'], status: 'template', coverClass: 'art-design',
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
    slug: 'feature', label: 'GAME DESIGN + QA', title: 'Feature Design & QA Validation',
    summary: 'A cross-functional portfolio exercise: design a Daily Reward feature, then validate it as if it were going into production.',
    categories: ['design', 'qa'], status: 'personal-study', coverClass: 'art-feature',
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
      youtube: null, googleSheets: null, gdd: null
    }
  },
  {
    slug: 'ads', label: 'ADS MONETIZATION · PERSONAL STUDY', title: 'Rewarded Ads Monetization',
    summary: 'A personal case study exploring player-friendly ad placements, revenue metrics and a testable optimization hypothesis.',
    categories: ['ads'], status: 'personal-study', coverClass: 'art-ads',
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
