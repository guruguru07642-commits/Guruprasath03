import "./App.css";
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate
} from "react-router-dom";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import FacultyList from "./pages/Facultylist.jsx";
import FeedbackForm from "./pages/Feedbackform.jsx";
import MyFeedback from "./pages/Myfeedback.jsx";
import FeedbackManagement from "./pages/Feedbackmanagement.jsx";
import FacultyReport from "./pages/Facultyreport.jsx";
import DepartmentReport from "./pages/Departmentreport.jsx";

function App() {

  const [user, setUser] = React.useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const navigate = useNavigate();

  const handleLogin = (email, role) => {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userRole", role);

    setUser(true);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");

    setUser(false);
    navigate("/");
  };

  const Layout = ({ children }) => (
    <div style={{ padding: "20px" }}>

      <h2>Faculty Feedback System</h2>

      <nav style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "20px"
      }}>

        <Link to="/dashboard">Dashboard</Link>
        <Link to="/faculty">Faculty</Link>
        <Link to="/feedback-form">Feedback Form</Link>
        <Link to="/my-feedback">My Feedback</Link>

        {localStorage.getItem("userRole") === "Admin" && (
          <>
            <Link to="/feedback-management">
              Feedback Management
            </Link>

            <Link to="/faculty-report">
              Faculty Report
            </Link>

            <Link to="/department-report">
              Department Report
            </Link>
          </>
        )}

        <button onClick={handleLogout}>
          Logout
        </button>

      </nav>

      <hr />

      <div style={{ marginTop: "20px" }}>
        {children}
      </div>

    </div>
  );

  const PrivatePage = ({ children }) => {

    if (!user) {
      return <Navigate to="/" replace />;
    }

    return <Layout>{children}</Layout>;
  };

  return (

    <Routes>

      <Route
        path="/"
        element={
          user
            ? <Navigate to="/dashboard" replace />
            : <Login onLogin={handleLogin} />
        }
      />

      <Route path="/dashboard"
        element={<PrivatePage><Dashboard /></PrivatePage>}
      />

      <Route path="/faculty"
        element={<PrivatePage><FacultyList /></PrivatePage>}
      />

      <Route path="/feedback-form"
        element={<PrivatePage><FeedbackForm /></PrivatePage>}
      />

      <Route path="/my-feedback"
        element={<PrivatePage><MyFeedback /></PrivatePage>}
      />

      <Route path="/feedback-management"
        element={
          localStorage.getItem("userRole") === "Admin" && user
            ? <PrivatePage><FeedbackManagement /></PrivatePage>
            : <Navigate to="/dashboard" replace />
        }
      />

      <Route path="/faculty-report"
        element={
          localStorage.getItem("userRole") === "Admin" && user
            ? <PrivatePage><FacultyReport /></PrivatePage>
            : <Navigate to="/dashboard" replace />
        }
      />

      <Route path="/department-report"
        element={
          localStorage.getItem("userRole") === "Admin" && user
            ? <PrivatePage><DepartmentReport /></PrivatePage>
            : <Navigate to="/dashboard" replace />
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;