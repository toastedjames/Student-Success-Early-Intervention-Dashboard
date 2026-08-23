import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Users } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import RiskBadge from "../components/RiskBadge";

type RiskLevel = "Low" | "Medium" | "High";

interface Student {
  id: number;
  name: string;
  program: "Upward Bound" | "Talent Search";
  grade: number;
  attendance: number;
  gpa: number;
  risk: RiskLevel;
}

const students: Student[] = [
  {
    id: 1,
    name: "Alex Johnson",
    program: "Upward Bound",
    grade: 11,
    attendance: 68,
    gpa: 2.4,
    risk: "High",
  },
  {
    id: 2,
    name: "Maria Rodriguez",
    program: "Talent Search",
    grade: 12,
    attendance: 74,
    gpa: 2.8,
    risk: "High",
  },
  {
    id: 3,
    name: "James Williams",
    program: "Upward Bound",
    grade: 11,
    attendance: 81,
    gpa: 3.0,
    risk: "Medium",
  },
  {
    id: 4,
    name: "Emily Davis",
    program: "Talent Search",
    grade: 10,
    attendance: 79,
    gpa: 3.2,
    risk: "Medium",
  },
  {
    id: 5,
    name: "Daniel Brown",
    program: "Upward Bound",
    grade: 12,
    attendance: 94,
    gpa: 3.7,
    risk: "Low",
  },
  {
    id: 6,
    name: "Sophia Martinez",
    program: "Talent Search",
    grade: 11,
    attendance: 91,
    gpa: 3.8,
    risk: "Low",
  },
  {
    id: 7,
    name: "Michael Thompson",
    program: "Upward Bound",
    grade: 10,
    attendance: 85,
    gpa: 3.3,
    risk: "Medium",
  },
  {
    id: 8,
    name: "Olivia Wilson",
    program: "Talent Search",
    grade: 12,
    attendance: 97,
    gpa: 3.9,
    risk: "Low",
  },
];

function Students() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [programFilter, setProgramFilter] = useState("All");
  const [riskFilter, setRiskFilter] = useState("All");

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch = student.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesProgram =
        programFilter === "All" ||
        student.program === programFilter;

      const matchesRisk =
        riskFilter === "All" ||
        student.risk === riskFilter;

      return matchesSearch && matchesProgram && matchesRisk;
    });
  }, [searchTerm, programFilter, riskFilter]);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <section className="page-heading">
            <div>
              <h2>Students</h2>

              <p>
                Search, monitor, and review student progress and
                intervention risk.
              </p>
            </div>

            <div className="student-count">
              <Users size={20} />

              <span>
                {filteredStudents.length} Student
                {filteredStudents.length !== 1 ? "s" : ""}
              </span>
            </div>
          </section>

          <section className="filters-card">
            <div className="student-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search students by name..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>

            <select
              value={programFilter}
              onChange={(event) =>
                setProgramFilter(event.target.value)
              }
            >
              <option value="All">All Programs</option>

              <option value="Upward Bound">
                Upward Bound
              </option>

              <option value="Talent Search">
                Talent Search
              </option>
            </select>

            <select
              value={riskFilter}
              onChange={(event) =>
                setRiskFilter(event.target.value)
              }
            >
              <option value="All">
                All Risk Levels
              </option>

              <option value="Low">
                Low Risk
              </option>

              <option value="Medium">
                Medium Risk
              </option>

              <option value="High">
                High Risk
              </option>
            </select>
          </section>

          <section className="dashboard-card student-directory">
            <div className="card-header">
              <div>
                <h2>Student Directory</h2>

                <p>
                  {filteredStudents.length} student
                  {filteredStudents.length !== 1
                    ? "s"
                    : ""}{" "}
                  found
                </p>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Program</th>
                    <th>Grade</th>
                    <th>Attendance</th>
                    <th>GPA</th>
                    <th>Risk Level</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="student-row"
                      onClick={() =>
                        navigate(`/students/${student.id}`)
                      }
                    >
                      <td>
                        <div className="student-name">
                          <div className="student-avatar">
                            {student.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")}
                          </div>

                          <span>{student.name}</span>
                        </div>
                      </td>

                      <td>{student.program}</td>

                      <td>
                        Grade {student.grade}
                      </td>

                      <td>
                        {student.attendance}%
                      </td>

                      <td>
                        {student.gpa.toFixed(1)}
                      </td>

                      <td>
                        <RiskBadge
                          level={student.risk}
                        />
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="empty-state"
                      >
                        No students found matching your
                        filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Students;