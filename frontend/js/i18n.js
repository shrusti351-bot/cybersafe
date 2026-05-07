(() => {
  const supported = ['en', 'hi', 'kn'];

  function getLang() {
    const v = localStorage.getItem('csh_lang') || 'en';
    return supported.includes(v) ? v : 'en';
  }

  function setLang(lang) {
    const next = supported.includes(lang) ? lang : 'en';
    localStorage.setItem('csh_lang', next);
    applyTranslations();
    document.dispatchEvent(new CustomEvent('csh:lang-changed', { detail: { lang: next } }));
  }

  function t(key) {
    const lang = getLang();
    const dict = window.CSH_TRANSLATIONS?.[lang] || {};
    return dict[key] || window.CSH_TRANSLATIONS?.en?.[key] || key;
  }

  function applyTranslations(root = document) {
    const lang = getLang();
    const nodes = root.querySelectorAll('[data-i18n]');
    nodes.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.documentElement.setAttribute('lang', lang);
  }

  function initLanguageSwitcher() {
    const sel = document.querySelector('#langSelect');
    if (!sel) return;
    sel.value = getLang();
    sel.addEventListener('change', () => setLang(sel.value));
  }

  window.CSH_I18N = { t, getLang, setLang, applyTranslations };

  document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    applyTranslations();
  });
})();

