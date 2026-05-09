export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <style>
      :root {
        --bg: oklch(0.16 0.015 265);
        --fg: oklch(0.97 0.005 250);
        --muted: oklch(0.7 0.02 250);
        --primary: oklch(0.78 0.16 200);
        --primary-fg: oklch(0.16 0.015 265);
        --border: oklch(1 0 0 / 0.12);
      }
      body {
        font: 15px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif;
        background: var(--bg);
        color: var(--fg);
        display: grid;
        place-items: center;
        min-height: 100vh;
        margin: 0;
        padding: 1.5rem;
      }
      .card {
        max-width: 28rem;
        width: 100%;
        text-align: center;
        padding: 2rem;
        border-radius: 1rem;
        border: 1px solid var(--border);
        background: oklch(0.21 0.02 265 / 0.85);
        box-shadow: 0 8px 32px -8px oklch(0 0 0 / 0.5);
      }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; font-weight: 600; letter-spacing: -0.02em; }
      p { color: var(--muted); margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button {
        padding: 0.5rem 1rem;
        border-radius: 9999px;
        font: inherit;
        cursor: pointer;
        text-decoration: none;
        border: 1px solid transparent;
      }
      .primary {
        background: linear-gradient(135deg, oklch(0.78 0.16 200), oklch(0.7 0.22 295));
        color: var(--primary-fg);
        font-weight: 500;
      }
      .secondary {
        background: oklch(0.25 0.025 265);
        color: var(--fg);
        border-color: var(--border);
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" type="button" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
