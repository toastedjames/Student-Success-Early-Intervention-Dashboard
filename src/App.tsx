import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentProfile from "./pages/StudentProfile";
import Interventions from "./pages/Interventions";
import Analytics from "./pages/Analytics";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/students" element={<Students />} />

        <Route
          path="/students/:id"
          element={<StudentProfile />}
        />

        <Route
          path="/interventions"
          element={<Interventions />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;