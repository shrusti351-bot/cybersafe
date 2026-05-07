const API = (() => {
  const baseUrl = localStorage.getItem('csh_api_base') || 'http://localhost:5000';

  async function request(path, { method = 'GET', body, headers = {}, isForm = false } = {}) {
    const opts = {
      method,
      credentials: 'include',
      headers: {
        ...(isForm ? {} : { 'Content-Type': 'application/json' }),
        ...headers
      }
    };
    if (body !== undefined) {
      opts.body = isForm ? body : JSON.stringify(body);
    }

    const res = await fetch(`${baseUrl}${path}`, opts);
    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await res.json() : await res.text();
    if (!res.ok) {
      const msg = data?.message || `Request failed (${res.status})`;
      const err = new Error(msg);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  // Auth
  const register = (payload) => request('/api/auth/register', { method: 'POST', body: payload });
  const login = (payload) => request('/api/auth/login', { method: 'POST', body: payload });
  const me = () => request('/api/auth/me');
  const logout = () => request('/api/auth/logout', { method: 'POST' });

  // Modules
  const listModules = (qs = '') => request(`/api/modules${qs}`);
  const getModule = (id) => request(`/api/modules/${id}`);
  const createModule = (payload) => request('/api/modules', { method: 'POST', body: payload });
  const updateModule = (id, payload) => request(`/api/modules/${id}`, { method: 'PUT', body: payload });
  const deleteModule = (id) => request(`/api/modules/${id}`, { method: 'DELETE' });

  // Scams
  const listScams = (qs = '') => request(`/api/scams${qs}`);
  const featuredScam = (qs = '') => request(`/api/scams/featured${qs}`);
  const getScam = (id) => request(`/api/scams/${id}`);
  const suggestScam = (payload) => request('/api/scams/suggest', { method: 'POST', body: payload });
  const approveScam = (id, payload) => request(`/api/scams/${id}/approve`, { method: 'PUT', body: payload });

  // Reports
  const createReport = (formData) => request('/api/reports', { method: 'POST', body: formData, isForm: true });
  const listReports = (qs = '') => request(`/api/reports${qs}`);
  const getReportById = (reportId) => request(`/api/reports/${encodeURIComponent(reportId)}`);
  const updateReportStatus = (id, payload) => request(`/api/reports/${id}/status`, { method: 'PUT', body: payload });

  // Dashboard
  const dashboardStats = () => request('/api/dashboard/stats');
  const todayTip = (qs = '') => request(`/api/tips/today${qs}`);
  const alerts = (qs = '') => request(`/api/alerts${qs}`);

  return {
    baseUrl,
    request,
    register,
    login,
    me,
    logout,
    listModules,
    getModule,
    createModule,
    updateModule,
    deleteModule,
    listScams,
    featuredScam,
    getScam,
    suggestScam,
    approveScam,
    createReport,
    listReports,
    getReportById,
    updateReportStatus,
    dashboardStats,
    todayTip,
    alerts
  };
})();

