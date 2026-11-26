const STORAGE_KEY = 'br-theme';

function getSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch (_) {
    return 'light';
  }
}

export function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    isDark ? '#0f1714' : '#0F766E'
  );
  syncThemeButtons();
}

export function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch (_) {}
  applyTheme(nextTheme);
}

function syncThemeButtons() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    const label = button.querySelector('[data-theme-label]');
    if (label) label.textContent = isDark ? 'Dark mode' : 'Light mode';
  });
}

function createThemeButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.themeToggle = '';
  button.className = 'theme-toggle-button';
  button.innerHTML =
    '<svg class="theme-icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>' +
    '<svg class="theme-icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"></path></svg>' +
    '<span data-theme-label>Light mode</span>';
  button.addEventListener('click', toggleTheme);
  return button;
}

function ensureThemeButton() {
  if (document.querySelector('[data-theme-toggle]')) {
    syncThemeButtons();
    return;
  }

  const button = createThemeButton();
  const publicActions = document.querySelector('.site-nav-actions');
  const portalNavbar = document.querySelector('.navbar-right');

  if (publicActions) {
    publicActions.prepend(button);
  } else if (portalNavbar) {
    const wrapper = document.createElement('div');
    wrapper.className = 'navbar-item';
    wrapper.appendChild(button);
    portalNavbar.prepend(wrapper);
  } else {
    button.classList.add('theme-toggle-button--fixed');
    document.body.appendChild(button);
  }
  syncThemeButtons();
}

applyTheme(getSavedTheme());

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ensureThemeButton, { once: true });
} else {
  ensureThemeButton();
}

const observer = new MutationObserver(() => ensureThemeButton());
observer.observe(document.documentElement, { childList: true, subtree: true });
