const notify = document.querySelector('#notifyBtn');
notify?.addEventListener('click', () => { notify.textContent = 'Listo, te avisaremos'; notify.disabled = true; });
const theme = document.querySelector('#themeBtn');
const themeKey = 'estudio-bateria-tema';
const localPage = location.protocol === 'file:';
const incomingTheme = localPage && new URLSearchParams(location.search).get('tema');
let savedTheme;
try { savedTheme = localStorage.getItem(themeKey); } catch {}

function updateThemeButton(dark) {
  const english = document.documentElement.lang === 'en';
  theme.setAttribute('aria-label', english ? 'Dark mode' : 'Modo oscuro');
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = english
    ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
    : (dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  theme.textContent = dark ? '☀' : '☾';
}

function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  updateThemeButton(dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#102228' : '#eef5f5';
  if (localPage) {
    // El almacenamiento de archivos locales puede ser distinto para cada página.
    for (const link of document.querySelectorAll('a[href*=".html"]')) {
      const url = new URL(link.href);
      url.searchParams.set('tema', dark ? 'oscuro' : 'claro');
      link.href = url.href;
    }
  }
}

function rememberTheme(dark) {
  try { localStorage.setItem(themeKey, dark ? 'oscuro' : 'claro'); } catch {}
  applyTheme(dark);
}

if (incomingTheme === 'oscuro' || incomingTheme === 'claro') {
  rememberTheme(incomingTheme === 'oscuro');
  const url = new URL(location.href);
  url.searchParams.delete('tema');
  try { history.replaceState(null, '', url); } catch {}
} else {
  applyTheme(savedTheme === 'oscuro');
}
theme.addEventListener('click', () => rememberTheme(!document.documentElement.classList.contains('dark')));
const languagePicker = document.querySelector('.idiomas');
if (languagePicker) {
  const buttons = languagePicker.querySelectorAll('[data-lang]');
  const translations = [];
  for (const [key, attribute] of [['data-en', null], ['data-en-label', 'aria-label'], ['data-en-title', 'title']]) {
    for (const node of document.querySelectorAll('[' + key + ']')) {
      translations.push({ node, attribute, es: attribute ? node.getAttribute(attribute) : node.textContent, en: node.getAttribute(key) });
    }
  }
  function showLanguage(language) {
    document.documentElement.lang = language;
    for (const entry of translations) {
      if (entry.attribute) entry.node.setAttribute(entry.attribute, entry[language]);
      else entry.node.textContent = entry[language];
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    updateThemeButton(document.documentElement.classList.contains('dark'));
    updateLocalLanguageLinks();
    if (localPage && fileLanguage) {
      const url = new URL(location.href);
      url.searchParams.set('idioma', language);
      try { history.replaceState(null, '', url); } catch {}
    }
  }
  showLanguage(document.documentElement.lang);
  for (const button of buttons) button.addEventListener('click', () => {
    showLanguage(button.dataset.lang);
    try { localStorage.setItem(languageKey, button.dataset.lang); } catch {}
  });
}
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => { document.querySelectorAll('.nav a').forEach(item => item.classList.remove('active')); link.classList.add('active'); }));
