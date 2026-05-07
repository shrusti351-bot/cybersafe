(() => {
  function getTheme() {
    return localStorage.getItem('csh_theme') || 'light';
  }

  function setTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem('csh_theme', t);
    document.documentElement.classList.toggle('dark', t === 'dark');
  }

  function initThemeToggle() {
    const btn = document.querySelector('#themeToggle');
    const label = document.querySelector('#themeLabel');
    setTheme(getTheme());

    if (!btn) return;
    btn.checked = getTheme() === 'dark';
    if (label) label.textContent = btn.checked ? 'Dark' : 'Light';
    btn.addEventListener('change', () => {
      setTheme(btn.checked ? 'dark' : 'light');
      if (label) label.textContent = btn.checked ? 'Dark' : 'Light';
    });
  }

  function toast(message, type = 'info') {
    const colors = {
      info: 'bg-slate-900 text-white',
      success: 'bg-emerald-600 text-white',
      warning: 'bg-amber-500 text-white',
      danger: 'bg-red-600 text-white'
    };
    const wrap = document.querySelector('#toastHost') || (() => {
      const host = document.createElement('div');
      host.id = 'toastHost';
      host.className = 'fixed top-4 right-4 z-50 space-y-2';
      document.body.appendChild(host);
      return host;
    })();

    const el = document.createElement('div');
    el.className = `toast ${colors[type] || colors.info} shadow-lg rounded-xl px-4 py-3 max-w-sm border border-white/10 backdrop-blur`;
    el.textContent = message;
    wrap.appendChild(el);

    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 250ms ease';
      setTimeout(() => el.remove(), 280);
    }, 2800);
  }

  function qs() {
    const params = new URLSearchParams(location.search);
    return params;
  }

  window.CSH_UI = { toast, qs, setTheme, getTheme };

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
  });
})();

