import "./styles.css";
import { checks, toolLimits } from "./checks.js";

const app = document.querySelector("#app");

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
      <form class="target-form">
        <label for="target-url">Page URL</label>
        <div class="input-row">
          <input id="target-url" name="target-url" type="url" placeholder="https://example.ca/page" />
          <button type="submit">Start review</button>
        </div>
      </form>
    </section>

    <section class="summary-grid" aria-label="Review summary">
      <article class="metric">
        <span>${checks.length}</span>
        <p>guided checks</p>
      </article>
      <article class="metric">
        <span>${counts.high + counts.critical}</span>
        <p>high-risk areas</p>
      </article>
      <article class="metric">
        <span>${counts.manual}</span>
        <p>manual tasks</p>
      </article>
      <article class="metric caution">
        <span>0</span>
        <p>verified yet</p>
      </article>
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
                  <input type="checkbox" data-check="${check.id}" />
                  Evidence captured
                </label>
              </article>
            `
          )
          .join("")}
      </section>
    </section>
  </section>
`;

const filterButtons = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".check-card")];
const verifiedMetric = document.querySelector(".metric.caution span");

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

  const verified = document.querySelectorAll("[data-check]:checked").length;
  verifiedMetric.textContent = verified;
});
