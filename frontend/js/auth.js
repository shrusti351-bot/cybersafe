(() => {
  const state = {
    user: null
  };

  function setUser(user) {
    state.user = user || null;
    renderAuthUI();
  }

  function isAdmin() {
    return state.user?.role === 'admin';
  }

  function renderAuthUI() {
    const loginBtn = document.querySelector('#navLogin');
    const logoutBtn = document.querySelector('#navLogout');
    const adminLink = document.querySelector('#navAdminLink');
    const meLabel = document.querySelector('#navMeLabel');

    if (loginBtn) loginBtn.classList.toggle('hidden', Boolean(state.user));
    if (logoutBtn) logoutBtn.classList.toggle('hidden', !state.user);
    if (adminLink) adminLink.classList.toggle('hidden', !isAdmin());
    if (meLabel) {
      meLabel.textContent = state.user ? state.user.email : '';
      meLabel.classList.toggle('hidden', !state.user);
    }
  }

  async function hydrate() {
    try {
      const { user } = await API.me();
      setUser(user);
    } catch (_) {
      setUser(null);
    }
  }

  async function logout() {
    try {
      await API.logout();
    } finally {
      setUser(null);
      window.CSH_UI?.toast('Logged out', 'success');
      if (location.pathname.endsWith('dashboard.html')) location.href = 'index.html';
    }
  }

  function requireAdminOrRedirect() {
    if (!state.user) {
      window.CSH_UI?.toast('Please login first', 'warning');
      location.href = 'login.html';
      return false;
    }
    if (!isAdmin()) {
      window.CSH_UI?.toast('Admin access required', 'danger');
      location.href = 'index.html';
      return false;
    }
    return true;
  }

  window.CSH_AUTH = { state, hydrate, logout, isAdmin, requireAdminOrRedirect };

  document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.querySelector('#navLogout');
    if (logoutBtn) logoutBtn.addEventListener('click', (e) => (e.preventDefault(), logout()));
    hydrate();
  });
})();

