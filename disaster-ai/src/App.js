import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Auth/login";
import Register from "./components/Auth/Register";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

import Student from "./components/dashboard/student";
import Admin from "./components/dashboard/admin";
import AlertPanel from "./components/alert/alertPanel";

// DRILLS
import Earthquake from "./components/drill/earthquake";
import FloodDrill from "./components/drill/flood";
import FireDrill from "./components/drill/fire";
import LDrill from "./components/drill/lDrill";
import TDrill from "./components/drill/tDrill";

// QUIZZES
import EarthquakeQuiz from "./components/quiz/earthquakeQuiz";
import FireQuiz from "./components/quiz/fireQuiz";
import FloodQuiz from "./components/quiz/floodQuiz";
import LQuiz from "./components/quiz/lQuiz";
import TQuiz from "./components/quiz/tQuiz";

function App() {
  return (
    <Router>
      <Routes>
        {/* --- AUTH --- */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* --- DASHBOARDS (PROTECTED) --- */}
        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <Student />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/alerts"
          element={
            <ProtectedRoute role="admin">
              <AlertPanel />
            </ProtectedRoute>
          }
        />

        {/* --- DRILLS --- */}
        <Route path="/drill/earthquake" element={<Earthquake />} />
        <Route path="/drill/flood" element={<FloodDrill />} />
        <Route path="/drill/fire" element={<FireDrill />} />
        <Route path="/drill/lightning" element={<LDrill />} />
        <Route path="/drill/tornado" element={<TDrill />} />

        {/* --- QUIZZES --- */}
        <Route path="/quiz/earthquake" element={<EarthquakeQuiz />} />
        <Route path="/quiz/fire" element={<FireQuiz />} />
        <Route path="/quiz/flood" element={<FloodQuiz />} />
        <Route path="/quiz/lightning" element={<LQuiz />} />
        <Route path="/quiz/tornado" element={<TQuiz />} />

        {/* --- FALLBACKS --- */}
        <Route path="/quiz" element={<EarthquakeQuiz />} />
        <Route path="/drill" element={<Earthquake />} />
      </Routes>
    </Router>
  );
}

export default App;
