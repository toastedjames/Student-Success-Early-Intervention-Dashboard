# Student Success & Early Intervention Platform

A web-based student success monitoring platform designed to help educational support programs identify at-risk students, monitor academic progress, and manage student interventions.

The platform provides a centralized interface for tracking students across programs such as **Upward Bound** and **Talent Search**, allowing staff to identify students who may need additional academic or engagement support.

---

## Features

### 📊 Dashboard

- Monitor overall student metrics and program performance
- View student risk distribution
- Track attendance and academic progress
- Identify high-risk students requiring attention

### 👨‍🎓 Student Management

- Search students by name
- Filter students by program
- Filter students by risk level
- View GPA, attendance, grade level, and risk classification
- Navigate to individual student profiles

### 📄 Student Profiles

- View detailed student information
- Monitor academic performance and attendance
- Review student risk levels
- Track individual progress indicators

### 🚨 Intervention Management

- Search interventions by student or intervention type
- Filter interventions by priority
- Filter interventions by status
- Create new interventions using an interactive modal
- Automatically update intervention summary metrics
- Track intervention progress as:
  - Open
  - In Progress
  - Resolved

### 📈 Analytics

- Student risk distribution
- Attendance trends
- Program comparison
- GPA distribution
- Intervention outcomes
- Student performance summary metrics

---

## Screenshots

### Dashboard

![Dashboard](./screenshots/dashboard.png)

The dashboard provides a centralized overview of student performance, risk levels, attendance trends, and key program metrics.

---

### Students

![Students Page](./screenshots/students.png)

Search and filter students by program and risk level.

---

### Student Profile

![Student Profile](./screenshots/student-profile.png)

View detailed information about individual students, including academic performance, attendance, and risk indicators.

---

### Interventions

![Interventions Page](./screenshots/interventions.png)

Track student support activities, intervention priority, status, and assigned staff.

---

### Add Intervention

![Add Intervention Modal](./screenshots/add-intervention.png)

Create a new intervention using an interactive form. New interventions are dynamically added to the application state and summary metrics update automatically.

---

### Analytics

![Analytics Dashboard](./screenshots/analytics.png)

Visualize student risk distribution, attendance trends, GPA distribution, program performance, and intervention outcomes.

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- React Router
- Recharts
- Lucide React
- CSS

### Backend Architecture

The project includes a backend foundation prepared for future integration using:

- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic

> The current version uses mock data and React state. Persistent backend and database integration is planned for a future version.

---

## Project Structure

```text
student-success-platform/
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Header.tsx
│       │   ├── Sidebar.tsx
│       │   └── RiskBadge.tsx
│       │
│       ├── pages/
│       │   ├── Dashboard.tsx
│       │   ├── Students.tsx
│       │   ├── StudentProfile.tsx
│       │   ├── Interventions.tsx
│       │   └── Analytics.tsx
│       │
│       ├── App.tsx
│       └── index.css
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── schemas/
│   │   └── routers/
│   │
│   ├── requirements.txt
│   └── .env
│
├── screenshots/
│   ├── dashboard.png
│   ├── students.png
│   ├── student-profile.png
│   ├── interventions.png
│   ├── add-intervention.png
│   └── analytics.png
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone <your-repository-url>
cd student-success-platform
```

### Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## Application Workflow

```text
Dashboard
    │
    ├── View Program Metrics
    │
    ├── Students
    │      │
    │      ├── Search Students
    │      ├── Filter by Program
    │      ├── Filter by Risk Level
    │      └── View Student Profile
    │
    ├── Interventions
    │      │
    │      ├── Search Interventions
    │      ├── Filter by Priority
    │      ├── Filter by Status
    │      └── Create Intervention
    │
    └── Analytics
           │
           ├── Risk Distribution
           ├── Attendance Trends
           ├── Program Comparison
           ├── GPA Distribution
           └── Intervention Outcomes
```

---

## Key Engineering Features

- Multi-page React application using React Router
- Reusable UI components for navigation and risk classification
- Dynamic student search and filtering
- Individual student profile routing
- Interactive intervention creation using React state
- Dynamic intervention metrics
- Responsive data visualization using Recharts
- Scalable backend architecture prepared for REST API and database integration

---

## Future Improvements

- Connect FastAPI to PostgreSQL
- Persist student and intervention records
- Implement REST API integration
- Add authentication and role-based access control
- Support intervention editing and deletion
- Implement automated student risk scoring
- Add notifications for high-risk students
- Add CSV import and export
- Containerize the application using Docker
- Deploy the platform to cloud infrastructure

---

## Project Purpose

This project demonstrates the development of a data-driven student support platform combining:

- Academic performance monitoring
- Student risk identification
- Intervention management
- Interactive data visualization
- Responsive frontend workflows

The goal is to provide educational support staff with a centralized system for identifying students who may benefit from additional support and monitoring the effectiveness of interventions.
