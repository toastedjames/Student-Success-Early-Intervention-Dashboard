import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  GraduationCap,
  CalendarCheck,
  Target,
  AlertTriangle,
  ClipboardList,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import RiskBadge from "../components/RiskBadge";

const students = [
  {
    id: "1",
    name: "Alex Johnson",
    program: "Upward Bound",
    grade: 11,
    attendance: 68,
    gpa: 2.4,
    risk: "High" as const,
    email: "alex.johnson@example.edu",
    goals: [
      {
        title: "Improve Mathematics Grade",
        status: "In Progress",
        progress: 60,
      },
      {
        title: "Attend Weekly Tutoring",
        status: "At Risk",
        progress: 40,
      },
      {
        title: "Complete College Preparation Plan",
        status: "Not Started",
        progress: 15,
      },
    ],
    interventions: [
      {
        date: "Aug 18, 2026",
        type: "Academic Support",
        description: "Referred to weekly mathematics tutoring.",
      },
      {
        date: "Aug 10, 2026",
        type: "Advisor Meeting",
        description:
          "Discussed declining attendance and academic performance.",
      },
      {
        date: "Jul 28, 2026",
        type: "Family Communication",
        description:
          "Contacted parent regarding attendance concerns.",
      },
    ],
    riskFactors: [
      "Attendance below the 70% intervention threshold",
      "GPA below the academic performance target",
      "Multiple incomplete academic goals",
    ],
  },
  {
    id: "2",
    name: "Maria Rodriguez",
    program: "Talent Search",
    grade: 12,
    attendance: 74,
    gpa: 2.8,
    risk: "High" as const,
    email: "maria.rodriguez@example.edu",
    goals: [],
    interventions: [],
    riskFactors: [
      "Multiple overdue academic goals",
      "Attendance below target",
    ],
  },
];

function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find(
    (student) => student.id === id
  );

  if (!student) {
    return (
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <Header />

          <div className="dashboard-content">
            <h2>Student Not Found</h2>

            <button
              className="back-button"
              onClick={() => navigate("/students")}
            >
              <ArrowLeft size={18} />
              Back to Students
            </button>
          </div>
        </main>
      </div>
    );
  }

  const initials = student.name
    .split(" ")
    .map((name) => name[0])
    .join("");

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <button
            className="back-button"
            onClick={() => navigate("/students")}
          >
            <ArrowLeft size={18} />
            Back to Students
          </button>

          <section className="student-profile-header">
            <div className="profile-main">
              <div className="profile-avatar">
                {initials}
              </div>

              <div>
                <div className="profile-title-row">
                  <h2>{student.name}</h2>

                  <RiskBadge level={student.risk} />
                </div>

                <p>
                  {student.program} · Grade {student.grade}
                </p>

                <span>{student.email}</span>
              </div>
            </div>
          </section>

          <section className="profile-stats-grid">
            <div className="profile-stat">
              <div className="profile-stat-icon">
                <GraduationCap size={22} />
              </div>

              <div>
                <span>Current GPA</span>
                <strong>{student.gpa.toFixed(1)}</strong>
              </div>
            </div>

            <div className="profile-stat">
              <div className="profile-stat-icon">
                <CalendarCheck size={22} />
              </div>

              <div>
                <span>Attendance</span>
                <strong>{student.attendance}%</strong>
              </div>
            </div>

            <div className="profile-stat">
              <div className="profile-stat-icon">
                <Target size={22} />
              </div>

              <div>
                <span>Active Goals</span>
                <strong>{student.goals.length}</strong>
              </div>
            </div>
          </section>

          <section className="profile-grid">
            <div className="dashboard-card">
              <div className="card-header">
                <div>
                  <h2>Early Intervention Assessment</h2>
                  <p>
                    Factors contributing to the current risk level.
                  </p>
                </div>

                <AlertTriangle size={22} />
              </div>

              <div className="risk-factors">
                {student.riskFactors.map((factor, index) => (
                  <div
                    className="risk-factor"
                    key={index}
                  >
                    <span className="risk-factor-number">
                      {index + 1}
                    </span>

                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-card">
              <div className="card-header">
                <div>
                  <h2>Active Goals</h2>
                  <p>
                    Individual academic and program goals.
                  </p>
                </div>
              </div>

              {student.goals.length > 0 ? (
                <div className="goals-list">
                  {student.goals.map((goal, index) => (
                    <div
                      className="goal-item"
                      key={index}
                    >
                      <div className="goal-info">
                        <div>
                          <strong>{goal.title}</strong>
                          <span>{goal.status}</span>
                        </div>

                        <strong>{goal.progress}%</strong>
                      </div>

                      <div className="goal-progress-bar">
                        <div
                          className="goal-progress-fill"
                          style={{
                            width: `${goal.progress}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-profile-state">
                  No active goals available.
                </p>
              )}
            </div>
          </section>

          <section className="dashboard-card interventions-history">
            <div className="card-header">
              <div>
                <h2>Intervention History</h2>
                <p>
                  Previous advisor actions and student support activities.
                </p>
              </div>

              <ClipboardList size={22} />
            </div>

            {student.interventions.length > 0 ? (
              <div className="intervention-list">
                {student.interventions.map(
                  (intervention, index) => (
                    <div
                      className="intervention-item"
                      key={index}
                    >
                      <div className="intervention-date">
                        {intervention.date}
                      </div>

                      <div className="intervention-content">
                        <strong>
                          {intervention.type}
                        </strong>

                        <p>
                          {intervention.description}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            ) : (
              <p className="empty-profile-state">
                No intervention history available.
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default StudentProfile;