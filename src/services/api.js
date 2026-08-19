// API Base Configuration
let API_BASE_URL = localStorage.getItem('rh_api_url') || 'http://127.0.0.1:8000/api/v1';

export const setApiUrl = (url) => {
  API_BASE_URL = url;
  localStorage.setItem('rh_api_url', url);
};

export const getApiUrl = () => API_BASE_URL;

// Token helpers
export const getToken = () => localStorage.getItem('rh_token');
export const setToken = (token) => {
  if (token) localStorage.setItem('rh_token', token);
  else localStorage.removeItem('rh_token');
};

// Generic Fetch Wrapper — throws on any non-OK response
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    throw new Error(`Network error: Cannot reach ${API_BASE_URL}. Make sure the Laravel server is running (php artisan serve).`);
  }
  clearTimeout(timeoutId);

  // Parse body first regardless
  let body;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    body = await response.json();
  } else {
    body = await response.text();
  }

  if (!response.ok) {
    const message = (typeof body === 'object' && body?.message) ? body.message
      : (typeof body === 'string' ? body : `HTTP ${response.status}`);
    const err = new Error(message);
    err.status = response.status;
    err.body = body;
    throw err;
  }

  // Support Laravel paginated responses ({ data: [...], meta: {...} })
  if (typeof body === 'object' && body !== null && Array.isArray(body.data) && body.meta) {
    return body.data; // unwrap paginated list
  }

  // Support { data: [...] } envelope
  if (typeof body === 'object' && body !== null && body.data !== undefined && !('access_token' in body) && !('token' in body)) {
    return body.data;
  }

  return body;
}

// API Services Object
export const apiService = {
  // Auth
  async login(email, password) {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const token = data.access_token || data.token;
    const user = data.user || data;
    if (token) {
      setToken(token);
      return { success: true, user };
    }
    throw new Error('Login succeeded but no token was returned from the server.');
  },

  async logout() {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch (_) {
      // Ignore logout errors
    }
    setToken(null);
    return { success: true };
  },

  async getMe() {
    const data = await apiFetch('/auth/me');
    return data.user || data;
  },

  // Dashboard Stats
  async getDashboardStats() {
    return await apiFetch('/dashboard/stats');
  },

  // Companies
  async getCompanies() {
    return await apiFetch('/companies');
  },

  async createCompany(companyData) {
    return await apiFetch('/companies', {
      method: 'POST',
      body: JSON.stringify(companyData),
    });
  },

  // Departments
  async getDepartments() {
    return await apiFetch('/departments');
  },

  async createDepartment(deptData) {
    return await apiFetch('/departments', {
      method: 'POST',
      body: JSON.stringify(deptData),
    });
  },

  // Employees
  async getEmployees(params = {}) {
    const query = new URLSearchParams(params).toString();
    return await apiFetch(`/employees${query ? `?${query}` : ''}`);
  },

  async getOrgChart() {
    return await apiFetch('/employees/org-chart');
  },

  async createEmployee(employeeData) {
    return await apiFetch('/employees', {
      method: 'POST',
      body: JSON.stringify(employeeData),
    });
  },

  async updateEmployee(id, employeeData) {
    return await apiFetch(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employeeData),
    });
  },

  async deleteEmployee(id) {
    await apiFetch(`/employees/${id}`, { method: 'DELETE' });
    return true;
  },

  // Attendance
  async getAttendance() {
    return await apiFetch('/attendance');
  },

  async clockIn(payload = {}) {
    return await apiFetch('/attendance/clock-in', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async clockOut(recordId) {
    return await apiFetch('/attendance/clock-out', {
      method: 'POST',
      body: JSON.stringify({ recordId }),
    });
  },

  // Leave Management
  async getLeaveRequests() {
    return await apiFetch('/leave-requests');
  },

  async createLeaveRequest(leaveData) {
    return await apiFetch('/leave-requests', {
      method: 'POST',
      body: JSON.stringify(leaveData),
    });
  },

  async approveLeave(id) {
    return await apiFetch(`/leave-requests/${id}/approve`, { method: 'POST' });
  },

  async rejectLeave(id) {
    return await apiFetch(`/leave-requests/${id}/reject`, { method: 'POST' });
  },

  async getLeaveTypes() {
    return await apiFetch('/leave-types');
  },

  async getLeaveBalances() {
    return await apiFetch('/leave-balances');
  },

  // Payroll
  async getPayrollRuns() {
    return await apiFetch('/payroll-runs');
  },

  async createPayrollRun(payrollData) {
    return await apiFetch('/payroll-runs', {
      method: 'POST',
      body: JSON.stringify(payrollData),
    });
  },

  async getPayslips() {
    return await apiFetch('/payslips');
  },

  // Performance & Goals
  async getGoals() {
    return await apiFetch('/goals');
  },

  async createGoal(goalData) {
    return await apiFetch('/goals', {
      method: 'POST',
      body: JSON.stringify(goalData),
    });
  },

  async updateGoalProgress(id, progress) {
    return await apiFetch(`/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ progress }),
    });
  },

  async updateGoal(id, goalData) {
    return await apiFetch(`/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(goalData),
    });
  },

  async getReviewCycles() {
    return await apiFetch('/review-cycles');
  },

  async createReviewCycle(cycleData) {
    return await apiFetch('/review-cycles', {
      method: 'POST',
      body: JSON.stringify(cycleData),
    });
  },

  // Recruitment
  async getJobOpenings() {
    return await apiFetch('/job-openings');
  },

  async createJobOpening(jobData) {
    return await apiFetch('/job-openings', {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  },

  async getCandidates() {
    return await apiFetch('/candidates');
  },

  async createCandidate(candidateData) {
    return await apiFetch('/candidates', {
      method: 'POST',
      body: JSON.stringify(candidateData),
    });
  },

  async updateCandidateStage(id, stage) {
    return await apiFetch(`/candidates/${id}/stage`, {
      method: 'PUT',
      body: JSON.stringify({ stage }),
    });
  },

  // Announcements
  async getAnnouncements() {
    return await apiFetch('/announcements');
  },

  async createAnnouncement(announcementData) {
    return await apiFetch('/announcements', {
      method: 'POST',
      body: JSON.stringify(announcementData),
    });
  },

  // Audit Logs
  async getAuditLogs() {
    return await apiFetch('/audit-logs');
  },
};
