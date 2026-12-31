import "./App.css";
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  useLocation
} from "react-router-dom";
import {
  FaGraduationCap,
  FaTachometerAlt,
  FaChalkboardTeacher,
  FaCommentMedical,
  FaHistory,
  FaTasks,
  FaChartBar,
  FaBuilding,
  FaSignOutAlt
} from "react-icons/fa";

// IMPORTANT: Make sure these filenames match the EXACT uppercase/lowercase spelling in your src/pages/ folder!
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import FacultyList from "./pages/Facultylist.jsx";
import FeedbackForm from "./pages/Feedbackform.jsx";
import MyFeedback from "./pages/Myfeedback.jsx";
import FeedbackManagement from "./pages/Feedbackmanagement.jsx";
import FacultyReport from "./pages/Facultyreport.jsx";
import DepartmentReport from "./pages/Departmentreport.jsx";

function Layout({ children, userEmail, userRole, onLogout }) {
  const location = useLocation();
  const isAdmin = userRole === "Admin";

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/faculty": "Faculty Directory",
    "/feedback-form": "Submit Feedback",
    "/my-feedback": "My Feedback",
    "/feedback-management": "Feedback Management",
    "/faculty-report": "Faculty Report",
    "/department-report": "Department Report"
  };

  const currentTitle = pageTitles[location.pathname] || "Faculty Feedback System";

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <FaGraduationCap />
          <span>Feedback Portal</span>
        </div>

        <p className="menu-title">Menu</p>

        <nav>
          <NavLink to="/dashboard" className="nav-link">
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/faculty" className="nav-link">
            <FaChalkboardTeacher />
            <span>Faculty</span>
          </NavLink>

          {!isAdmin && (
            <>
              <NavLink to="/feedback-form" className="nav-link">
                <FaCommentMedical />
                <span>Feedback Form</span>
              </NavLink>

              <NavLink to="/my-feedback" className="nav-link">
                <FaHistory />
                <span>My Feedback</span>
              </NavLink>
            </>
          )}

          {isAdmin && (
            <>
              <NavLink to="/feedback-management" className="nav-link">
                <FaTasks />
                <span>Feedback Management</span>
              </NavLink>

              <NavLink to="/faculty-report" className="nav-link">
                <FaChartBar />
                <span>Faculty Report</span>
              </NavLink>

              <NavLink to="/department-report" className="nav-link">
                <FaBuilding />
                <span>Department Report</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <p>{userEmail}</p>
          <button type="button" onClick={onLogout}>
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-content">
        <header className="navbar">
          <div>
            <h2>{currentTitle}</h2>
            <p>Faculty Feedback Management System</p>
          </div>

          <div className="navbar-user">
            <div>
              <strong>{userRole}</strong>
              <small>{userEmail}</small>
            </div>
            <div className="avatar">
              {(userEmail || "U").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}

function PrivatePage({ user, userEmail, userRole, onLogout, children }) {
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <Layout userEmail={userEmail} userRole={userRole} onLogout={onLogout}>
      {children}
    </Layout>
  );
}

function App() {
  const [user, setUser] = React.useState(
    localStorage.getItem("loggedIn") === "true"
  );
  const [userEmail, setUserEmail] = React.useState(
    localStorage.getItem("userEmail") || ""
  );
  const [userRole, setUserRole] = React.useState(
    localStorage.getItem("userRole") || "Student"
  );

  const navigate = useNavigate();

  const handleLogin = (email, role) => {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userRole", role);

    setUser(true);
    setUserEmail(email);
    setUserRole(role);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");

    setUser(false);
    setUserEmail("");
    setUserRole("Student");
    navigate("/");
  };

  const isAdmin = userRole === "Admin";

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          <PrivatePage
            user={user}
            userEmail={userEmail}
            userRole={userRole}
            onLogout={handleLogout}
          >
            <Dashboard />
          </PrivatePage>
        }
      />

      <Route
        path="/faculty"
        element={
          <PrivatePage
            user={user}
            userEmail={userEmail}
            userRole={userRole}
            onLogout={handleLogout}
          >
            <FacultyList />
          </PrivatePage>
        }
      />

      <Route
        path="/feedback-form"
        element={
          <PrivatePage
            user={user}
            userEmail={userEmail}
            userRole={userRole}
            onLogout={handleLogout}
          >
            <FeedbackForm />
          </PrivatePage>
        }
      />

      <Route
        path="/my-feedback"
        element={
          <PrivatePage
            user={user}
            userEmail={userEmail}
            userRole={userRole}
            onLogout={handleLogout}
          >
            <MyFeedback />
          </PrivatePage>
        }
      />

      <Route
        path="/feedback-management"
        element={
          user && isAdmin ? (
            <PrivatePage
              user={user}
              userEmail={userEmail}
              userRole={userRole}
              onLogout={handleLogout}
            >
              <FeedbackManagement />
            </PrivatePage>
          ) : (
            <Navigate to="/dashboard" replace />
          )
        }
      />

      <Route
        path="/faculty-report"
        element={
          user && isAdmin ? (
            <PrivatePage
              user={user}
              userEmail={userEmail}
              userRole={userRole}
              onLogout={handleLogout}
            >
              <FacultyReport />
            </PrivatePage>
          ) : (
            <Navigate to="/dashboard" replace />
          )
        }
      />

      <Route
        path="/department-report"
        element={
          user && isAdmin ? (
            <PrivatePage
              user={user}
              userEmail={userEmail}
              userRole={userRole}
              onLogout={handleLogout}
            >
              <DepartmentReport />
            </PrivatePage>
          ) : (
            <Navigate to="/dashboard" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
