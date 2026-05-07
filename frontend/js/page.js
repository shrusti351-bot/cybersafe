window.CSH_PAGE = (() => {
  function setActiveNav() {
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav]').forEach((a) => {
      a.classList.toggle('text-blue-700', a.getAttribute('data-nav') === path);
      a.classList.toggle('font-semibold', a.getAttribute('data-nav') === path);
    });
  }

  function init() {
    setActiveNav();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => window.CSH_PAGE.init());

