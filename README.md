# 🎓 Velure | Premium Attendance Management Portal

![Velure Logo](https://img.shields.io/badge/Velure-Maroon%20Edition-800000?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

Velure is a production-grade, frontend-only **Attendance Management System** designed for elite educational institutions. Built with a stunning **Maroon & Burgundy** aesthetic, it provides a seamless, interactive experience for both teachers and students.

---

## ✨ Key Features

### 🏢 Dashboards
- **Teacher Dashboard**: Real-time class metrics, pending correction requests, and attendance trends.
- **Student Dashboard**: Individual attendance percentage, total lecture tracking, and application history.

### ✅ Attendance Management
- **Mark Attendance**: Interactive grid for teachers to log daily presence with "Mark All" capabilities.
- **CSV Import**: Simulated upload and parsing of monthly attendance sheets.
- **Attendance Correction**: A unique workflow allowing students to apply for corrections with reasons, and teachers to approve/reject with comments.

### 📊 Analytics & Reports
- **Dynamic Charts**: Powered by Recharts, showing weekly/monthly trends and subject-wise breakdowns.
- **Status Distribution**: Visual representation of Present vs. Absent ratios.
- **Detailed Logs**: Filterable tables with student performance metrics and trend indicators.

### 🎨 Design & Experience
- **Premium Aesthetic**: Curated Maroon, Burgundy, and Gold palette with Glassmorphism effects.
- **Micro-interactions**: Smooth transitions and hover effects using Framer Motion.
- **Persistence**: Full data persistence using Zustand and LocalStorage.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS, shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts
- **State Management**: Zustand
- **Notifications**: Sonner

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/bigturtle679/wdproject.git
   ```
2. Navigate to the project directory:
   ```bash
   cd wdproject
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🔐 Demo Credentials

Use the following credentials to explore the different roles:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Teacher** | `teacher@demo.com` | `1234` |
| **Student** | `student1@demo.com` | `1234` |
| **Student** | `student2@demo.com` | `1234` |

---

## 📁 File Structure

```text
/src
  /components     # Reusable UI elements (Sidebar, MetricCards, etc.)
  /pages          # Main view components (Dashboard, Login, Reports)
  /hooks          # Custom hooks (useAuth)
  /store          # Zustand state definitions & persistence
  /mock-data      # Initial seeding for the demo
  /utils          # Helper functions (cn utility)
```

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Developed with ❤️ by Velure Technologies
</p>
