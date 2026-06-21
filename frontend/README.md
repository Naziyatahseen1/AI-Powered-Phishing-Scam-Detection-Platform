# AI-Powered Phishing & Scam Detection Platform - Frontend Portal

A premium, high-fidelity cybersecurity-themed React.js frontend built with **Vite**, **React Router v6**, **Axios**, **Bootstrap 5**, and **Chart.js** (via `react-chartjs-2`).

This application connects to a Spring Boot backend running on `http://localhost:8080/api` to provide real-time threat analysis and control dictionaries.

---

## 🎨 Theme & Visuals
The frontend implements a professional **Cybersecurity Dark Theme** utilizing:
- **Neon Cyan & Neon Pink Warning Accents** for threat visibility.
- **Glassmorphism panels** using backdrop blurs and subtle glowing borders.
- **Custom animated loaders** that mimic network system checks and radar sweeps.
- **Micro-interactions** like pulse states, scan lines, and hover transitions.

---

## 📁 Project Structure
```text
src/
 ├── api/
 │    └── axiosConfig.js       # Base Axios client with automatic JWT headers
 ├── assets/
 │    └── logo.svg             # Cybersecurity brand shield vector logo
 ├── components/
 │    ├── Navbar.jsx           # Global sticky navigation with role badge
 │    ├── Sidebar.jsx          # Left-docked panel for quick tool shortcuts
 │    ├── Footer.jsx           # Corporate copyright and guard indicators
 │    ├── LoadingSpinner.jsx   # Radar scanning animation
 │    ├── AlertMessage.jsx     # Notifications for errors and success
 │    ├── ProtectedRoute.jsx   # Client-side router guard for USER/ADMIN roles
 │    ├── RiskMeter.jsx        # SVG circular progress gauge indicating threats
 │    └── StatCard.jsx         # Metric display units with custom neon drop-shadows
 ├── context/
 │    └── AuthContext.jsx      # Global state for credentials and active session
 ├── pages/
 │    ├── LandingPage.jsx      # Portal homepage detailing the platform metrics
 │    ├── LoginPage.jsx        # Access terminal for credentials
 │    ├── RegisterPage.jsx     # Account initialization registry
 │    ├── UserDashboard.jsx    # Real-time scan graphs and summary counters
 │    ├── UrlDetection.jsx     # Ingestion console for URL address analysis
 │    ├── MessageDetection.jsx # Text input block parsing for scam vocabulary
 │    ├── EmailDetection.jsx   # Multi-field parser for email subject/body
 │    ├── ScanHistory.jsx      # Personal paginated scan logs table with filters & sorting
 │    └── AdminDashboard.jsx   # System status, blacklist manager, keyword editor, and audit logs
 ├── services/
 │    ├── authService.js       # Auth API request mappings
 │    ├── detectionService.js  # Scanners API request mappings
 │    ├── historyService.js    # Personal logs API request mappings
 │    └── adminService.js      # Console configuration API request mappings
 ├── routes/
 │    └── AppRoutes.jsx        # Navigation path layouts
 ├── index.css                 # Master design system rules, variables and keyframe rules
 ├── main.jsx                  # Application bootloader
 └── App.jsx                   # Main layout structure wrapper
```

---

## 🚀 Setup & Execution

### Prerequisites
1. **Node.js**: Ensure Node v18+ is installed.
2. **Spring Boot Backend**: Ensure backend is running at `http://localhost:8080`.

### Installation
Move into the `frontend` folder and install dependencies:
```bash
cd frontend
npm install
```

### Running Locally
Start the Vite local development server:
```bash
npm run dev
```

### Building for Production
To compile minified assets:
```bash
npm run build
```
*(Windows users: If the parent workspace path contains spaces/ampersands `&`, use the following direct invocation to bypass cmd shell path-split bugs)*:
```bash
node node_modules/vite/bin/vite.js build
```
The compiled output will be generated inside the `dist/` directory.

---

## 🔒 User Roles & Credentials
The platform implements role-based navigation:
- **USER**: Access to dashboard, URL Scan, Message Scan, Email Scan, and Personal logs.
- **ADMIN**: Access to all user logs, blacklisted hosts controller, keyword dictionary, and system audit logs.
