# qa-practice-portfolio

[![Playwright Tests](https://github.com/enkh-bayarkhuu/qa-practice-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/enkh-bayarkhuu/qa-practice-portfolio/actions/workflows/playwright.yml)

Manual + automation QA practice portfolio — test cases, bug reports, API testing, and Playwright tests :)

## About This Project

This repository is where I’m building practical QA skills. It started with manual testing (test cases, bug reports, exploratory testing) and has grown to include API testing with Postman and automated tests with Playwright.

I’m using it to practise writing clear documentation, exploring different testing approaches, and slowly adding automation so I can understand both sides of software quality.

## Objectives
 
- Write clear, structured test cases and bug reports
- Practise functional, exploratory, and API testing
- Document expected vs actual results and edge cases
- Learn test automation with Playwright (JavaScript)
- Get more comfortable with tools used in real QA work

## Portfolio Sections

- **API Testing:** Test cases and results using Postman (JSONPlaceholder and Postman Echo)
- **DemoQA:** Manual testing practice with test cases and bug reports
- **Exploratory Testing:** Issues and unexpected behaviour found while using real apps, websites, and devices
- **Automation Testing:** — Playwright (JavaScript) tests for DemoQA pages (Text Box, Check Box, and more)

## Tools & Platforms

- **Playwright** — Browser automation (JavaScript)
- **Postman** — API testing (GET, POST, PATCH, headers, different body formats)
- **DemoQA** — Manual and automated testing practice
- **Git & GitHub** — Version control and sharing the portfolio
- **Notion** — Organizing test cases, results, and notes

## How to Run the Playwright Tests

```bash
cd automation-testing/playwright 
npm install                             # Install dependencies
npx playwright test                     # Run all tests
npx playwright test --project=chromium  # Run Chromium tests
npx playwright show-report              # View HTML report
```

## Progress
This is still a work in progress. I’m continuing to add more test cases, bug reports, and automated tests as I learn.
