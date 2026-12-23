# Bhavya Malik — QA Automation Engineer Portfolio

[![Playwright tests](https://github.com/malikbhavya17/bhavya-qa-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/malikbhavya17/bhavya-qa-portfolio/actions/workflows/playwright.yml)
[![Live site](https://img.shields.io/badge/live-bhavya--qa--portfolio.vercel.app-b7f36b?logo=vercel&logoColor=white)](https://bhavya-qa-portfolio.vercel.app)

**QA Automation Engineer · SDET** with 4+ years in software testing, including 2.5+ years of Playwright automation with JavaScript.
This repository is my portfolio site, **and it is tested the way I test products**: an end-to-end Playwright suite runs on every push and pull request before anything goes live.

### 👉 [bhavya-qa-portfolio.vercel.app](https://bhavya-qa-portfolio.vercel.app)

<p align="center">
  <img src="docs/screenshot.png" alt="Portfolio home page on desktop" width="74%" />
  &nbsp;
  <img src="docs/screenshot-mobile.png" alt="Portfolio home page on mobile" width="22%" />
</p>

---

## How it's tested

The suite lives in [`tests/`](tests) and follows the **Page Object Model**: selectors and actions sit in [`tests/pages/PortfolioPage.js`](tests/pages/PortfolioPage.js), and the specs read like test cases.

| Area | What the tests check |
|---|---|
| Page load | Title and hero render, every section exists, **no JavaScript or console errors** |
| Hero test runner | The animated checks finish on "ALL CHECKS PASSED · 5/5" |
| Layout regression | Floating badges never cover the runner's status or Re-run button (a real bug this suite caught) |
| Navigation | Each nav link (including Availability) scrolls its section into view and updates the URL |
| Projects | Each filter shows only its own projects; the pop-up pages with Next/Previous and arrow keys and closes with Esc; framework diagram renders; no placeholder text or client names |
| Contact | Email, LinkedIn and GitHub links are well-formed; **Copy** really puts the email on the clipboard; the footer and the portfolio project link to this repository |
| Resume | The download is served as a PDF |
| Mobile (Pixel 7) | The menu opens, navigates and closes; nothing overflows the screen |

**In CI** ([`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)), GitHub Actions installs dependencies, builds the production site, runs the suite on desktop and mobile Chromium, and uploads the HTML report as an artifact. Failed tests retry once with a trace recorded for debugging.

## What's on the site

- **Animated test-runner hero** with experience at a glance
- **Core strengths**: Page Object Model framework design, REST API testing, SQL validation and CI/CD
- **Skills and tools**, including AI-assisted QA, with how often I use each tool
- **Seven real projects from my career** (client names omitted) across health insurance, e-learning, HRMS, government, analytics and travel, plus this portfolio itself, with filters and a framework-structure diagram
- **Experience and education**, plus availability for international remote work
- **Contact cards** with one-click copy and a resume download

## Tech stack

| | |
|---|---|
| Site | Next.js (App Router), React, plain CSS, lucide-react icons |
| Testing | Playwright Test (JavaScript), Page Object Model |
| CI | GitHub Actions |
| Hosting | Vercel: `main` deploys to production, every pull request gets a preview |

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npx playwright install chromium   # first time only
npm run dev                       # http://localhost:3000
npm test                          # run the Playwright suite
npm run test:report               # open the last HTML report
```

## Project structure

```
app/
  page.jsx          # page content and components (edit your details at the top)
  layout.jsx        # page title and description
  globals.css       # styles
public/resume.pdf   # downloadable CV
tests/
  pages/PortfolioPage.js   # page object
  portfolio.spec.js        # end-to-end specs
playwright.config.js       # desktop + mobile projects, local/CI web server
.github/workflows/         # CI pipeline
```

## Contact

[LinkedIn](https://www.linkedin.com/in/bhavyamalik57) · [malikbhavya17@gmail.com](mailto:malikbhavya17@gmail.com) · [Resume (PDF)](https://bhavya-qa-portfolio.vercel.app/resume.pdf)
