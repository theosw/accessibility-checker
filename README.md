# Accessibility Checker

A guided accessibility review workspace for teams that need more than a raw automated scan.

The product direction is based on a few practical lessons from current guidance and practitioner discussions:

- Automated accessibility tools are useful for fast feedback, but they do not prove WCAG conformance.
- Incomplete page renders must be made explicit because partial scans can send reviewers chasing false issues.
- Manual keyboard, zoom, content, form, media, and assistive technology checks need first-class workflow support.
- Findings should carry confidence and evidence status so teams know what has actually been verified.

## Run locally

```sh
npm install
npm run dev
```

## Current scope

- Filterable guided checks mapped to WCAG-oriented review areas.
- Trust notes that explain automated-tool limitations.
- Local evidence tracking in the browser.
- Markdown report export for review handoff.

## Research sources

- Government of Canada Accessibility Testing 101: https://a11y.canada.ca/en/accessibility-testing-101/
- Reddit discussion about WAVE false or partial results: https://www.reddit.com/r/accessibility/comments/1sy3yck/wave_accessibility_check_giving_false_results/
- Reddit discussion about current accessibility testing stacks: https://www.reddit.com/r/accessibility/comments/1m5wfql/accessibility_testing_tools_what_are_your_goto/
- Stack Overflow discussion about axe and Accessibility Insights result differences: https://stackoverflow.com/questions/64151819/accessibility-insights-automated-test-differ-from-axe
