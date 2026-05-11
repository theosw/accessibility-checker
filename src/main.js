import "./styles.css";
import { checks, researchSources, toolLimits } from "./checks.js";

const app = document.querySelector("#app");
const storageKey = "accessibility-checker-state";
const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
const hasStartedReview = Boolean(saved.reviewStartedAt);

const counts = checks.reduce(
  (totals, check) => {
    totals[check.method.includes("Manual") ? "manual" : "assisted"] += 1;
    totals[check.severity.toLowerCase()] = (totals[check.severity.toLowerCase()] || 0) + 1;
    return totals;
  },
  { manual: 0, assisted: 0 }
);

app.innerHTML = `
  <section class="shell">
    <div class="toast" role="status" aria-live="polite" hidden>
      Review started
    </div>

    <header class="topbar">
      <div>
        <p class="eyebrow">WCAG 2.2 guided review</p>
        <h1>Accessibility Checker</h1>
      </div>
      <button class="icon-button" type="button" aria-label="Export report" title="Export report">
        <span aria-hidden="true">↓</span>
      </button>
    </header>

    <section class="scan-panel" aria-labelledby="scan-title">
      <div>
        <h2 id="scan-title">Review target</h2>
        <p>Combine automated signals with keyboard, content, and assistive technology checks.</p>
      </div>
      <form class="target-form ${hasStartedReview ? "is-complete" : ""}">
        <label for="target-url">Page URL</label>
        <div class="input-row">
          <input id="target-url" name="target-url" type="text" inputmode="url" autocomplete="url" placeholder="example.ca/page" value="${saved.targetUrl || ""}" />
          <button type="submit" class="start-button">Start review</button>
        </div>
        <p class="form-note" id="target-status" role="status">
          ${
            hasStartedReview
              ? `Guided review started for ${saved.targetUrl}.`
              : "Enter a URL to create a guided review workspace. This does not run a live crawl yet."
          }
        </p>
      </form>
    </section>

    <section class="summary-grid" aria-label="Review summary">
      <article class="metric">
        <span>${checks.length}</span>
        <p>check templates</p>
      </article>
      <article class="metric">
        <span>${counts.high + counts.critical}</span>
        <p>priority prompts</p>
      </article>
      <article class="metric">
        <span>${counts.manual}</span>
        <p>manual checks</p>
      </article>
      <article class="metric caution">
        <span>0</span>
        <p>evidence captured</p>
      </article>
    </section>

    <section class="session-panel ${hasStartedReview ? "is-active" : ""}" aria-labelledby="session-title" tabindex="-1">
      <div>
        <p class="eyebrow">Current session</p>
        <h2 id="session-title">${hasStartedReview ? "Ready for guided testing" : "No review started"}</h2>
        <p id="session-copy">
          ${
            hasStartedReview
              ? "Use the checklist below to capture evidence. Template counts are not detected page issues."
              : "The checklist below is the review framework. Start a review to bind evidence and exports to a target URL."
          }
        </p>
      </div>
      <a class="target-link ${saved.targetUrl ? "" : "is-disabled"}" href="${saved.targetUrl || "#"}" target="_blank" rel="noreferrer">
        Open target
      </a>
    </section>

    <section class="workspace">
      <aside class="filters" aria-labelledby="filter-title">
        <h2 id="filter-title">Review modes</h2>
        <button class="filter is-active" type="button" data-filter="all">All checks</button>
        <button class="filter" type="button" data-filter="Manual">Manual</button>
        <button class="filter" type="button" data-filter="Automated">Automated + manual</button>
        <button class="filter" type="button" data-filter="Assisted">Assisted</button>

        <div class="limits">
          <h2>Trust notes</h2>
          <ul>
            ${toolLimits.map((limit) => `<li>${limit}</li>`).join("")}
          </ul>
        </div>
      </aside>

      <section class="checks" aria-label="Accessibility checks">
        ${checks
          .map(
            (check) => `
              <article class="check-card" data-method="${check.method}">
                <div class="check-head">
                  <div>
                    <p class="area">${check.area}</p>
                    <h2>${check.title}</h2>
                  </div>
                  <span class="severity ${check.severity.toLowerCase()}">${check.severity}</span>
                </div>
                <p class="why">${check.why}</p>
                <dl class="meta">
                  <div>
                    <dt>Method</dt>
                    <dd>${check.method}</dd>
                  </div>
                  <div>
                    <dt>WCAG</dt>
                    <dd>${check.wcag}</dd>
                  </div>
                  <div>
                    <dt>Confidence</dt>
                    <dd>${check.confidence}</dd>
                  </div>
                </dl>
                <ol>
                  ${check.steps.map((step) => `<li>${step}</li>`).join("")}
                </ol>
                <label class="verify">
                  <input type="checkbox" data-check="${check.id}" ${saved.verified?.includes(check.id) ? "checked" : ""} />
                  Evidence captured
                </label>
              </article>
            `
          )
          .join("")}
      </section>
    </section>

    <section class="source-band" aria-labelledby="source-title">
      <h2 id="source-title">Research basis</h2>
      <div class="source-list">
        ${researchSources
          .map(
            (source) => `
              <article>
                <h3><a href="${source.url}" target="_blank" rel="noreferrer">${source.label}</a></h3>
                <p>${source.note}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  </section>
`;

const filterButtons = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".check-card")];
const verifiedMetric = document.querySelector(".metric.caution span");
const targetInput = document.querySelector("#target-url");
const targetStatus = document.querySelector("#target-status");
const targetForm = document.querySelector(".target-form");
const exportButton = document.querySelector(".icon-button");
const startButton = document.querySelector(".start-button");
const sessionPanel = document.querySelector(".session-panel");
const sessionTitle = document.querySelector("#session-title");
const sessionCopy = document.querySelector("#session-copy");
const targetLink = document.querySelector(".target-link");
const toast = document.querySelector(".toast");
let toastTimeout;

const getVerifiedChecks = () => {
  return [...document.querySelectorAll("[data-check]:checked")].map((input) => input.dataset.check);
};

const getSavedState = () => {
  return JSON.parse(localStorage.getItem(storageKey) || "{}");
};

const updateSavedState = (updates = {}) => {
  const verified = [...document.querySelectorAll("[data-check]:checked")].map((input) => input.dataset.check);
  const current = getSavedState();
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      ...current,
      targetUrl: targetInput.value,
      verified,
      ...updates
    })
  );
  verifiedMetric.textContent = verified.length;
};

const normalizeTargetUrl = () => {
  const rawValue = targetInput.value.trim();
  if (!rawValue) return "";

  try {
    return new URL(rawValue).href;
  } catch {
    try {
      return new URL(`https://${rawValue}`).href;
    } catch {
      return "";
    }
  }
};

const updateSessionUi = ({ targetUrl, startedAt }) => {
  const isActive = Boolean(targetUrl && startedAt);
  targetForm.classList.toggle("is-complete", isActive);
  sessionPanel.classList.toggle("is-active", isActive);
  sessionTitle.textContent = isActive ? "Ready for guided testing" : "No review started";
  sessionCopy.textContent = isActive
    ? "Use the checklist below to capture evidence. Template counts are not detected page issues."
    : "The checklist below is the review framework. Start a review to bind evidence and exports to a target URL.";
  targetLink.href = targetUrl || "#";
  targetLink.classList.toggle("is-disabled", !targetUrl);
  targetStatus.textContent = isActive
    ? `Target saved. Guided review started for ${targetUrl}.`
    : "Enter a URL to create a guided review workspace. This does not run a live crawl yet.";
};

const showStartFeedback = (targetUrl) => {
  window.clearTimeout(toastTimeout);
  toast.textContent = `Review started for ${targetUrl}`;
  toast.hidden = false;
  toast.classList.add("is-visible");
  startButton.textContent = "Review started";
  sessionPanel.classList.remove("pulse");
  requestAnimationFrame(() => sessionPanel.classList.add("pulse"));

  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    startButton.textContent = "Start review";
    window.setTimeout(() => {
      toast.hidden = true;
    }, 200);
  }, 2200);
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    cards.forEach((card) => {
      const matches = filter === "all" || card.dataset.method.includes(filter);
      card.hidden = !matches;
    });
  });
});

document.addEventListener("change", (event) => {
  if (!event.target.matches("[data-check]")) return;

  updateSavedState();
});

targetInput.addEventListener("input", () => {
  updateSavedState({ reviewStartedAt: "" });
  updateSessionUi({ targetUrl: targetInput.value, startedAt: "" });
});

document.querySelector(".target-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const targetUrl = normalizeTargetUrl();

  if (!targetUrl) {
    targetStatus.textContent = "Enter a valid URL before starting the review.";
    targetInput.focus();
    return;
  }

  targetInput.value = targetUrl;
  const reviewStartedAt = new Date().toISOString();
  updateSavedState({ targetUrl, reviewStartedAt, verified: getVerifiedChecks() });
  updateSessionUi({ targetUrl, startedAt: reviewStartedAt });
  showStartFeedback(targetUrl);
  targetInput.blur();
  sessionPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  sessionPanel.focus({ preventScroll: true });
});

exportButton.addEventListener("click", () => {
  const verified = new Set([...document.querySelectorAll("[data-check]:checked")].map((input) => input.dataset.check));
  const lines = [
    "# Accessibility Review Report",
    "",
    `Target: ${targetInput.value || "Not specified"}`,
    `Generated: ${new Date().toLocaleString()}`,
    "",
    "## Verification Status",
    ...checks.map((check) => `- ${verified.has(check.id) ? "[x]" : "[ ]"} ${check.title} (${check.wcag})`),
    "",
    "## Manual Attention",
    ...checks
      .filter((check) => !verified.has(check.id))
      .map((check) => `- ${check.severity}: ${check.title} — ${check.why}`)
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "accessibility-review.md";
  link.click();
  URL.revokeObjectURL(url);
});

updateSavedState();
updateSessionUi({ targetUrl: saved.targetUrl || "", startedAt: saved.reviewStartedAt || "" });
