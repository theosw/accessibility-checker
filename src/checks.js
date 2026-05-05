export const checks = [
  {
    id: "render-completeness",
    area: "Scan reliability",
    title: "Confirm the scanned page fully rendered",
    severity: "Critical",
    method: "Manual",
    confidence: "Needs evidence",
    wcag: "Process",
    why:
      "Community reports show scanner results become misleading when previews miss JavaScript-rendered, blocked, or hidden content.",
    steps: [
      "Compare the scanned preview against the live page.",
      "Check authentication, bot protection, cookie banners, and lazy-loaded regions.",
      "Stop the audit if major content is absent from the scanner view."
    ]
  },
  {
    id: "keyboard-path",
    area: "Keyboard",
    title: "Keyboard path is complete and visible",
    severity: "High",
    method: "Manual",
    confidence: "Human verified",
    wcag: "2.1.1, 2.4.3, 2.4.7",
    why:
      "Automated tools cannot reliably prove that all interactive workflows can be completed without a pointer.",
    steps: [
      "Tab forward and backward through the full page.",
      "Use Enter, Space, and arrow keys to operate controls.",
      "Record traps, missing focus indicators, and surprising focus order."
    ]
  },
  {
    id: "headings-landmarks",
    area: "Structure",
    title: "Headings and landmarks match the page meaning",
    severity: "Medium",
    method: "Assisted",
    confidence: "Needs evidence",
    wcag: "1.3.1, 2.4.6",
    why:
      "Tools can count elements, but humans need to confirm whether the page outline helps people understand and navigate the content.",
    steps: [
      "Review the heading outline in DOM order.",
      "Confirm there is one useful main landmark.",
      "Flag skipped levels only when they make the content harder to navigate."
    ]
  },
  {
    id: "names-roles-values",
    area: "Semantics",
    title: "Interactive controls expose names, roles, and states",
    severity: "High",
    method: "Automated + manual",
    confidence: "Needs evidence",
    wcag: "4.1.2",
    why:
      "A control can pass a label check and still be confusing when its state, expanded region, or purpose is unavailable to assistive tech.",
    steps: [
      "Inspect buttons, links, fields, menus, dialogs, and custom widgets.",
      "Verify accessible names are specific and stable.",
      "Confirm state changes are announced or otherwise available."
    ]
  },
  {
    id: "alt-text",
    area: "Content",
    title: "Images have useful alternatives or are decorative",
    severity: "Medium",
    method: "Manual",
    confidence: "Human verified",
    wcag: "1.1.1",
    why:
      "Scanners can detect missing alt attributes, but they cannot know whether the text conveys the image purpose in context.",
    steps: [
      "Review every meaningful image in context.",
      "Keep alt text concise and purpose-driven.",
      "Mark decorative images so they are ignored by assistive technology."
    ]
  },
  {
    id: "forms-errors",
    area: "Forms",
    title: "Form labels, instructions, and errors are recoverable",
    severity: "High",
    method: "Manual",
    confidence: "Needs evidence",
    wcag: "1.3.1, 3.3.1, 3.3.2, 3.3.3",
    why:
      "Error prevention and correction need workflow testing, especially after validation, save, and submit actions.",
    steps: [
      "Submit empty and invalid values.",
      "Confirm errors are tied to fields and announced.",
      "Check that suggestions explain how to fix the problem."
    ]
  },
  {
    id: "zoom-reflow",
    area: "Responsive",
    title: "Content works at 200% and reflows up to 400%",
    severity: "Medium",
    method: "Manual",
    confidence: "Needs evidence",
    wcag: "1.4.4, 1.4.10",
    why:
      "Layout, sticky UI, and dense data views often fail only when text size and viewport constraints change.",
    steps: [
      "Zoom to 200% and inspect all key workflows.",
      "Test narrow viewport reflow without horizontal scrolling for normal content.",
      "Check sticky headers, modals, tables, charts, and toolbars."
    ]
  },
  {
    id: "media",
    area: "Media",
    title: "Audio and video have equivalent access",
    severity: "Medium",
    method: "Manual",
    confidence: "Human verified",
    wcag: "1.2.2, 1.2.3, 1.2.5",
    why:
      "Captions, transcripts, and audio descriptions require content judgment beyond DOM scanning.",
    steps: [
      "Confirm captions are accurate and synchronized.",
      "Provide transcripts for important audio or video.",
      "Check whether visuals need audio description."
    ]
  }
];

export const toolLimits = [
  "Automated checks catch common failures, not overall WCAG conformance.",
  "A clean scan is not proof that keyboard, screen reader, zoom, or content quality checks passed.",
  "Results should show blocked content, partial renders, and uncertain findings clearly.",
  "Cross-checking tools helps, but human verification is still the trust anchor."
];

export const researchSources = [
  {
    label: "Government of Canada Accessibility Testing 101",
    url: "https://a11y.canada.ca/en/accessibility-testing-101/",
    note:
      "Emphasizes combining tools with keyboard testing, assistive technology, form review, media checks, validation, and zoom/reflow testing."
  },
  {
    label: "Reddit: WAVE false results discussion",
    url: "https://www.reddit.com/r/accessibility/comments/1sy3yck/wave_accessibility_check_giving_false_results/",
    note:
      "Users report lost time when a scanner analyzes an incomplete render without clearly warning that the scan target was partial."
  },
  {
    label: "Reddit: accessibility testing tool stacks",
    url: "https://www.reddit.com/r/accessibility/comments/1m5wfql/accessibility_testing_tools_what_are_your_goto/",
    note:
      "Practitioners describe mixed workflows: WCAG knowledge, checklists, axe, WAVE, Accessibility Insights, screen readers, zoom, and external audits."
  },
  {
    label: "Stack Overflow: Accessibility Insights and axe differences",
    url: "https://stackoverflow.com/questions/64151819/accessibility-insights-automated-test-differ-from-axe",
    note:
      "Even tools using the same engine can expose different results depending on rule selection and confidence policy."
  }
];
