import "./styles.css";

const app = document.querySelector("#app");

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
  </section>
`;
