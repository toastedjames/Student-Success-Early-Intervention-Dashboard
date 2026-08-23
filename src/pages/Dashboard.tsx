import {
  Users,
  AlertTriangle,
  Target,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import RiskBadge from "../components/RiskBadge";
import ProgressChart from "../components/ProgressChart";

const studentsRequiringAttention = [
  {
    id: 1,
    name: "Alex Johnson",
    program: "Upward Bound",
    attendance: 68,
    gpa: 2.4,
    risk: "High" as const,
    reason: "Low attendance and declining GPA",
  },
  {
    id: 2,
    name: "Maria Rodriguez",
    program: "Talent Search",
    attendance: 74,
    gpa: 2.8,
    risk: "High" as const,
    reason: "Multiple overdue academic goals",
  },
  {
    id: 3,
    name: "James Williams",
    program: "Upward Bound",
    attendance: 81,
    gpa: 3.0,
    risk: "Medium" as const,
    reason: "Declining program engagement",
  },
  {
    id: 4,
    name: "Emily Davis",
    program: "Talent Search",
    attendance: 79,
    gpa: 3.2,
    risk: "Medium" as const,
    reason: "Attendance below target",
  },
];

function Dashboard() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          {/* Statistics Cards */}
          <section className="stats-grid">
            <StatCard
              title="Total Students"
              value="248"
              change="+12 this month"
              icon={<Users size={24} />}
            />

            <StatCard
              title="High Risk Students"
              value="32"
              change="Requires attention"
              icon={<AlertTriangle size={24} />}
              variant="danger"
            />

            <StatCard
              title="Active Goals"
              value="184"
              change="72% completion"
              icon={<Target size={24} />}
              variant="success"
            />

            <StatCard
              title="Avg. Attendance"
              value="84%"
              change="+3.2% this month"
              icon={<ClipboardCheck size={24} />}
              variant="warning"
            />
          </section>

          {/* Charts and Risk Distribution */}
          <section className="dashboard-grid">
            <div className="dashboard-card">
              <div className="card-header">
                <div>
                  <h2>Student Progress Overview</h2>
                  <p>Academic and engagement trends</p>
                </div>

                <TrendingUp size={22} />
              </div>

              <div className="chart-area">
                <ProgressChart />
              </div>
            </div>

            <div className="dashboard-card">
              <div className="card-header">
                <div>
                  <h2>Risk Distribution</h2>
                  <p>Current student risk levels</p>
                </div>
              </div>

              <div className="risk-summary">
                <div className="risk-row">
                  <span className="risk-label">
                    <span className="risk-color low-color" />
                    Low Risk
                  </span>

                  <strong>156</strong>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill low-progress"
                    style={{ width: "63%" }}
                  />
                </div>

                <div className="risk-row">
                  <span className="risk-label">
                    <span className="risk-color medium-color" />
                    Medium Risk
                  </span>

                  <strong>60</strong>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill medium-progress"
                    style={{ width: "24%" }}
                  />
                </div>

                <div className="risk-row">
                  <span className="risk-label">
                    <span className="risk-color high-color" />
                    High Risk
                  </span>

                  <strong>32</strong>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill high-progress"
                    style={{ width: "13%" }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Students Requiring Attention */}
          <section className="dashboard-card attention-card">
            <div className="card-header">
              <div>
                <h2>Students Requiring Attention</h2>
                <p>
                  Students identified by the early intervention system.
                </p>
              </div>

              <button className="view-all-button">
                View All Students
              </button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Program</th>
                    <th>Attendance</th>
                    <th>GPA</th>
                    <th>Risk Level</th>
                    <th>Primary Concern</th>
                  </tr>
                </thead>

                <tbody>
                  {studentsRequiringAttention.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-name">
                          <div className="student-avatar">
                            {student.name
                              .split(" ")
                              .map((name) => name[0])
                              .join("")}
                          </div>

                          <span>{student.name}</span>
                        </div>
                      </td>

                      <td>{student.program}</td>

                      <td>{student.attendance}%</td>

                      <td>{student.gpa.toFixed(1)}</td>

                      <td>
                        <RiskBadge level={student.risk} />
                      </td>

                      <td>{student.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;