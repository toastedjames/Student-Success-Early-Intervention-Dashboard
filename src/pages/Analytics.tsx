import {
  Users,
  AlertTriangle,
  GraduationCap,
  ClipboardCheck,
  TrendingUp,
  Target,
} from "lucide-react";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const riskData = [
  { name: "Low Risk", value: 156, color: "#22c55e" },
  { name: "Medium Risk", value: 60, color: "#f59e0b" },
  { name: "High Risk", value: 32, color: "#ef4444" },
];

const attendanceData = [
  { month: "Sep", attendance: 78 },
  { month: "Oct", attendance: 80 },
  { month: "Nov", attendance: 76 },
  { month: "Dec", attendance: 82 },
  { month: "Jan", attendance: 84 },
  { month: "Feb", attendance: 86 },
];

const programData = [
  {
    program: "Upward Bound",
    attendance: 86,
    gpa: 3.2,
  },
  {
    program: "Talent Search",
    attendance: 82,
    gpa: 3.1,
  },
];

const gpaData = [
  { range: "Below 2.0", students: 8 },
  { range: "2.0–2.5", students: 24 },
  { range: "2.5–3.0", students: 46 },
  { range: "3.0–3.5", students: 82 },
  { range: "3.5–4.0", students: 88 },
];

const interventionData = [
  { name: "Resolved", value: 72 },
  { name: "In Progress", value: 18 },
  { name: "Open", value: 10 },
];

function Analytics() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <section className="page-heading">
            <div>
              <h2>Analytics</h2>
              <p>
                Monitor student outcomes, program performance, and
                intervention effectiveness.
              </p>
            </div>
          </section>

          {/* Summary Metrics */}
          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-icon">
                <Users size={24} />
              </div>

              <div>
                <span>Total Students</span>
                <h3>248</h3>
                <p>Across both programs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon warning-icon">
                <AlertTriangle size={24} />
              </div>

              <div>
                <span>High Risk Students</span>
                <h3>32</h3>
                <p>12.9% of students</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon success-icon">
                <GraduationCap size={24} />
              </div>

              <div>
                <span>Average GPA</span>
                <h3>3.18</h3>
                <p>+0.12 from last term</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon purple-icon">
                <ClipboardCheck size={24} />
              </div>

              <div>
                <span>Resolution Rate</span>
                <h3>72%</h3>
                <p>Resolved interventions</p>
              </div>
            </div>
          </section>

          {/* Risk + Attendance */}
          <section className="analytics-grid">
            <div className="dashboard-card analytics-card">
              <div className="card-header">
                <div>
                  <h2>Student Risk Distribution</h2>
                  <p>Current risk classification</p>
                </div>

                <AlertTriangle size={22} />
              </div>

              <div className="pie-chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {riskData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={entry.color}
                        />
                      ))}
                    </Pie>

                    <Tooltip />

                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="dashboard-card analytics-card">
              <div className="card-header">
                <div>
                  <h2>Attendance Trend</h2>
                  <p>Average attendance over time</p>
                </div>

                <TrendingUp size={22} />
              </div>

              <div className="analytics-chart">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="month" />

                    <YAxis
                      domain={[60, 100]}
                      tickFormatter={(value) => `${value}%`}
                    />

                    <Tooltip
                      formatter={(value) => `${value}%`}
                    />

                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="#2563eb"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Program Comparison + GPA */}
          <section className="analytics-grid">
            <div className="dashboard-card analytics-card">
              <div className="card-header">
                <div>
                  <h2>Program Comparison</h2>
                  <p>Average attendance by program</p>
                </div>

                <Users size={22} />
              </div>

              <div className="analytics-chart">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={programData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="program" />

                    <YAxis domain={[0, 100]} />

                    <Tooltip />

                    <Legend />

                    <Bar
                      dataKey="attendance"
                      name="Attendance (%)"
                      fill="#2563eb"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="dashboard-card analytics-card">
              <div className="card-header">
                <div>
                  <h2>GPA Distribution</h2>
                  <p>Student academic performance</p>
                </div>

                <GraduationCap size={22} />
              </div>

              <div className="analytics-chart">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={gpaData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="range" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                      dataKey="students"
                      name="Students"
                      fill="#16a34a"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Intervention Outcomes */}
          <section className="dashboard-card intervention-outcomes">
            <div className="card-header">
              <div>
                <h2>Intervention Outcomes</h2>
                <p>
                  Overall distribution of intervention statuses.
                </p>
              </div>

              <Target size={22} />
            </div>

            <div className="outcomes-chart">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={interventionData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                  />

                  <Tooltip
                    formatter={(value) => `${value}%`}
                  />

                  <Bar
                    dataKey="value"
                    name="Percentage"
                    fill="#7c3aed"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Analytics;