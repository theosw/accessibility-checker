# Accessibility Checker

A guided accessibility review workspace for teams that need more than a raw automated scan.

The product direction is based on a few practical lessons from accessibility guidance:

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

## References

- Government of Canada Accessibility Testing 101: https://a11y.canada.ca/en/accessibility-testing-101/
- W3C Web Content Accessibility Guidelines 2.2: https://www.w3.org/TR/WCAG22/
- W3C Easy Checks: https://www.w3.org/WAI/test-evaluate/preliminary/
