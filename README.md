# 🧑‍💼 HR Management System — Frontend

A modern, responsive **Human Resources Management System** built with **React 19** and **Vite**. It connects to a Laravel REST API backend and covers the full HR lifecycle: employees, attendance, leave, payroll, recruitment, performance, and more.

---

## 🚀 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19.x | UI framework |
| [Vite](https://vite.dev/) | 8.x | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | via CDN | Utility-first styling |
| [Font Awesome](https://fontawesome.com/) | via CDN | Icons |

---

## 📁 Project Structure

```
src/
├── main.jsx                  # App entry point
├── App.jsx                   # Root layout, routing, auth guard
├── App.css / index.css       # Global styles
│
├── context/
│   ├── AuthContext.jsx       # Authentication state & token management
│   └── ThemeContext.jsx      # Dark/light mode toggle
│
├── services/
│   ├── api.js                # All API calls (fetch wrapper + endpoints)
│   └── mockData.js           # Fallback mock data (dev/offline use)
│
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar
│   ├── TopBar.jsx            # Top header bar
│   ├── SearchModal.jsx       # Global search modal
│   └── SettingsModal.jsx     # App settings modal
│
└── views/
    ├── LoginView.jsx         # Authentication page
    ├── DashboardView.jsx     # KPI dashboard & charts
    ├── EmployeesView.jsx     # Employee directory & org chart
    ├── AttendanceView.jsx    # Attendance & time tracking
    ├── LeaveView.jsx         # Leave requests & approvals
    ├── PayrollView.jsx       # Payroll runs & payslips
    ├── PerformanceView.jsx   # Goals & performance reviews
    ├── RecruitmentView.jsx   # Job openings & candidates pipeline
    ├── AnnouncementsView.jsx # Company-wide announcements
    ├── CompaniesView.jsx     # Companies & departments
    └── AuditLogsView.jsx     # Security audit trail
```

---

## ⚙️ Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x
- The **Laravel backend** running at `http://127.0.0.1:8000` (see backend README)

---

## 🛠️ Installation & Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd RH_managment_systeme_front

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on all source files |

---

## 🔗 API Configuration

The frontend connects to the Laravel backend API. The base URL defaults to:

```
http://127.0.0.1:8000/api/v1
```

You can change it at runtime via the **Settings modal** in the app UI. The chosen URL is persisted in `localStorage` under the key `rh_api_url`.

All requests are authenticated via **Bearer tokens** (Laravel Sanctum), stored under `rh_token` in `localStorage`.

---

## 🔐 Authentication

1. Navigate to the app — unauthenticated users are redirected to the **Login** page.
2. Enter valid credentials (created via the backend seeder).
3. The JWT/Sanctum token is stored locally and attached to all API requests automatically.

**Default seeded credentials:**
```
Email:    admin@hrms.com
Password: password
```

---

## 🌙 Dark Mode

Dark mode is supported system-wide. Toggle it from the **Settings modal** (gear icon in the sidebar). The preference is persisted in `localStorage`.

---

## 📦 Production Build

```bash
npm run build
```

The compiled output lands in `dist/`. Deploy its contents to any static host (Nginx, Apache, Vercel, Netlify, etc.).

> Configure your web server to redirect all routes to `index.html` for client-side routing.

---

## 🐛 Known Issues Fixed

| Issue | Fix |
|---|---|
| `leave_type` object rendered as React child | Added `resolveLeaveType()` helper to safely coerce object or string |
| WebSocket error on `ws://127.0.0.1:5500//ws` | Harmless Live Server artifact — does not affect the Vite dev server |

---

## 📄 License

MIT
