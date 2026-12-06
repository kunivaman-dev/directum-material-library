(() => {
  const key = 'directum-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem(key); } catch {}
  function apply(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => { meta.content = theme === 'dark' ? '#0b1018' : '#ffffff'; });
    const button = document.querySelector('.theme-toggle');
    if (button) {
      const dark = theme === 'dark';
      button.textContent = dark ? '☀' : '☾';
      button.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
      button.title = button.getAttribute('aria-label');
      button.setAttribute('aria-pressed', String(dark));
    }
  }
  apply(preference === 'light' || preference === 'dark' ? preference : system.matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.topbar');
    if (!header) return;
    const actions = document.createElement('div');
    actions.className = 'header-actions';
    const figma = header.querySelector('.figma-link');
    if (figma) actions.append(figma);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch {}
      apply(preference);
    });
    actions.append(button);
    header.append(actions);
    apply(root.dataset.theme);
  });
  system.addEventListener('change', () => { if (preference !== 'light' && preference !== 'dark') apply(system.matches ? 'dark' : 'light'); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      apply(preference === 'light' || preference === 'dark' ? preference : system.matches ? 'dark' : 'light');
    }
  });
})();
