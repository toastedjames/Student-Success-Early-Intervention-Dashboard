import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Search,
  Plus,
  Calendar,
  User,
  X,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

type Priority = "Low" | "Medium" | "High";
type Status = "Open" | "In Progress" | "Resolved";

interface Intervention {
  id: number;
  student: string;
  program: "Upward Bound" | "Talent Search";
  type: string;
  priority: Priority;
  status: Status;
  date: string;
  advisor: string;
  description: string;
}

const initialInterventions: Intervention[] = [
  {
    id: 1,
    student: "Alex Johnson",
    program: "Upward Bound",
    type: "Academic Support",
    priority: "High",
    status: "In Progress",
    date: "Aug 18, 2026",
    advisor: "Program Advisor",
    description:
      "Student was referred to weekly mathematics tutoring after a decline in academic performance.",
  },
  {
    id: 2,
    student: "Maria Rodriguez",
    program: "Talent Search",
    type: "Goal Review",
    priority: "High",
    status: "Open",
    date: "Aug 16, 2026",
    advisor: "Program Advisor",
    description:
      "Multiple academic and college preparation goals are overdue.",
  },
  {
    id: 3,
    student: "James Williams",
    program: "Upward Bound",
    type: "Engagement Support",
    priority: "Medium",
    status: "In Progress",
    date: "Aug 12, 2026",
    advisor: "Program Coordinator",
    description:
      "Student participation in program activities has declined during the past month.",
  },
  {
    id: 4,
    student: "Emily Davis",
    program: "Talent Search",
    type: "Attendance Review",
    priority: "Medium",
    status: "Open",
    date: "Aug 8, 2026",
    advisor: "Program Advisor",
    description:
      "Attendance has fallen below the program participation target.",
  },
  {
    id: 5,
    student: "Daniel Brown",
    program: "Upward Bound",
    type: "Academic Check-In",
    priority: "Low",
    status: "Resolved",
    date: "Aug 2, 2026",
    advisor: "Program Coordinator",
    description:
      "Academic performance review completed and student is currently meeting goals.",
  },
];

function Interventions() {
  const [interventions, setInterventions] =
    useState<Intervention[]>(initialInterventions);

  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [student, setStudent] = useState("");
  const [program, setProgram] =
    useState<"Upward Bound" | "Talent Search">("Upward Bound");

  const [type, setType] = useState("");
  const [priority, setPriority] =
    useState<Priority>("Medium");

  const [description, setDescription] = useState("");

  const filteredInterventions = useMemo(() => {
    return interventions.filter((intervention) => {
      const matchesSearch =
        intervention.student
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        intervention.type
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesPriority =
        priorityFilter === "All" ||
        intervention.priority === priorityFilter;

      const matchesStatus =
        statusFilter === "All" ||
        intervention.status === statusFilter;

      return (
        matchesSearch &&
        matchesPriority &&
        matchesStatus
      );
    });
  }, [
    interventions,
    searchTerm,
    priorityFilter,
    statusFilter,
  ]);

  const openCases = interventions.filter(
    (item) => item.status === "Open"
  ).length;

  const inProgressCases = interventions.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolvedCases = interventions.filter(
    (item) => item.status === "Resolved"
  ).length;

  const resetForm = () => {
    setStudent("");
    setProgram("Upward Bound");
    setType("");
    setPriority("Medium");
    setDescription("");
  };

  const handleAddIntervention = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !student.trim() ||
      !type.trim() ||
      !description.trim()
    ) {
      return;
    }

    const newIntervention: Intervention = {
      id: Date.now(),
      student: student.trim(),
      program,
      type: type.trim(),
      priority,
      status: "Open",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      advisor: "Current Staff Member",
      description: description.trim(),
    };

    setInterventions((current) => [
      newIntervention,
      ...current,
    ]);

    resetForm();
    setIsModalOpen(false);
  };

  const closeModal = () => {
    resetForm();
    setIsModalOpen(false);
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <section className="page-heading">
            <div>
              <h2>Interventions</h2>

              <p>
                Track student support actions and monitor
                intervention progress.
              </p>
            </div>

            <button
              className="add-intervention-button"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size={18} />
              Add Intervention
            </button>
          </section>

          <section className="intervention-summary">
            <div className="summary-item">
              <AlertTriangle size={22} />

              <div>
                <span>Open Cases</span>
                <strong>{openCases}</strong>
              </div>
            </div>

            <div className="summary-item">
              <Calendar size={22} />

              <div>
                <span>In Progress</span>
                <strong>{inProgressCases}</strong>
              </div>
            </div>

            <div className="summary-item">
              <User size={22} />

              <div>
                <span>Resolved</span>
                <strong>{resolvedCases}</strong>
              </div>
            </div>
          </section>

          <section className="filters-card">
            <div className="student-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search student or intervention..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>

            <select
              value={priorityFilter}
              onChange={(event) =>
                setPriorityFilter(event.target.value)
              }
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">
                In Progress
              </option>
              <option value="Resolved">Resolved</option>
            </select>
          </section>

          <section className="interventions-list">
            {filteredInterventions.map((intervention) => (
              <article
                className="intervention-card"
                key={intervention.id}
              >
                <div className="intervention-card-header">
                  <div>
                    <h3>{intervention.student}</h3>

                    <span className="program-label">
                      {intervention.program}
                    </span>
                  </div>

                  <div className="intervention-badges">
                    <span
                      className={`priority-badge ${intervention.priority.toLowerCase()}`}
                    >
                      {intervention.priority} Priority
                    </span>

                    <span
                      className={`status-badge ${intervention.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {intervention.status}
                    </span>
                  </div>
                </div>

                <div className="intervention-type">
                  {intervention.type}
                </div>

                <p className="intervention-description">
                  {intervention.description}
                </p>

                <div className="intervention-meta">
                  <span>
                    <Calendar size={15} />
                    {intervention.date}
                  </span>

                  <span>
                    <User size={15} />
                    {intervention.advisor}
                  </span>
                </div>
              </article>
            ))}

            {filteredInterventions.length === 0 && (
              <div className="empty-interventions">
                No interventions found matching your filters.
              </div>
            )}
          </section>
        </div>
      </main>

      {isModalOpen && (
        <div
          className="modal-overlay"
          onClick={closeModal}
        >
          <div
            className="intervention-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>Add Intervention</h2>
                <p>
                  Create a new student support intervention.
                </p>
              </div>

              <button
                className="modal-close-button"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddIntervention}>
              <div className="form-group">
                <label htmlFor="student">
                  Student Name
                </label>

                <input
                  id="student"
                  type="text"
                  placeholder="Enter student name"
                  value={student}
                  onChange={(event) =>
                    setStudent(event.target.value)
                  }
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="program">
                    Program
                  </label>

                  <select
                    id="program"
                    value={program}
                    onChange={(event) =>
                      setProgram(
                        event.target.value as
                          | "Upward Bound"
                          | "Talent Search"
                      )
                    }
                  >
                    <option value="Upward Bound">
                      Upward Bound
                    </option>

                    <option value="Talent Search">
                      Talent Search
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="priority">
                    Priority
                  </label>

                  <select
                    id="priority"
                    value={priority}
                    onChange={(event) =>
                      setPriority(
                        event.target.value as Priority
                      )
                    }
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="type">
                  Intervention Type
                </label>

                <input
                  id="type"
                  type="text"
                  placeholder="e.g. Academic Support"
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">
                  Description
                </label>

                <textarea
                  id="description"
                  rows={5}
                  placeholder="Describe the intervention and planned support..."
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-intervention-button"
                >
                  Create Intervention
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Interventions;