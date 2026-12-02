# Case Study Layout Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make the Run From Tsunami case-study overview, QA result metrics, and test coverage readable and visually structured in light and dark themes.

**Architecture:** Keep the existing data-driven renderer in `js/project-detail.js`; improve the semantic markup it emits and add component-specific layout rules in `css/case-study.css`. No project data or copy changes are required.

**Tech Stack:** Buildless static HTML, vanilla JavaScript, CSS custom properties, browser smoke testing.

**Spec:** Approved in the conversation on 2026-12-02: preserve the current pastel/dark visual identity while separating labels and values, presenting QA metrics as cards, and clarifying the coverage table.

## Global Constraints

- Do not change project data, factual copy, URLs, or project lookup behavior.
- Preserve the existing light/dark theme variables and responsive breakpoints.
- Keep the coverage table horizontally usable on narrow screens.
- Keep changes limited to `js/project-detail.js` and `css/case-study.css`.

## Review Focus

- Long overview values must wrap without causing horizontal overflow.
- The Localization failure must remain visually distinguishable from passing rows.
- Four stats must remain readable at desktop, tablet, and mobile widths.
- Missing optional overview/stat/coverage data must continue to omit only its own block.
- Dark theme text and borders must retain sufficient contrast.

### Task 1: Restructure case-study detail markup

**Files:**
- Modify: `js/project-detail.js` (`overviewMarkup`, `statsMarkup`, `coverageMarkup`)

**Interfaces:**
- Consumes: existing project `overview`, `stats`, and `coverage` records.
- Produces: stable classes for overview cards, metric cards, table header cells, and pass/fail cells.

- [ ] Update `overviewMarkup` to emit label/value card classes and accessible grouping without changing values.
- [ ] Update `statsMarkup` to emit metric cards with separate value and label elements.
- [ ] Update `coverageMarkup` to add semantic table classes/data state hooks for recorded, pass, and fail values.
- [ ] Preserve the existing conditional early returns for missing data.

### Task 2: Style the case-study components

**Files:**
- Modify: `css/case-study.css`

**Interfaces:**
- Consumes: the classes emitted by Task 1 and existing theme tokens.
- Produces: clear card spacing, table hierarchy, state colors, wrapping behavior, and responsive grids.

- [ ] Style overview cards with consistent padding, label hierarchy, and safe wrapping.
- [ ] Style QA metric cards with distinct number/label hierarchy and aligned spacing.
- [ ] Style coverage table headers, numeric alignment, row separators, and pass/fail state emphasis.
- [ ] Add responsive rules for 4→2→1 card columns while retaining the existing mobile table scroll behavior.
- [ ] Add dark-theme-safe state colors using existing variables or scoped colors.

### Task 3: Verify rendered behavior

**Files:**
- Test: `project.html?id=run-from-tsunami` in the browser

- [ ] Run the static-site verification script.
- [ ] Open/reload the detail page and confirm overview, metrics, and coverage render without concatenated labels.
- [ ] Check desktop and narrow mobile widths for overflow and readable card/table layout.
- [ ] Run editor diagnostics for `js/project-detail.js` and `css/case-study.css`.

