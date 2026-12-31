import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaCommentDots,
  FaStar,
  FaClock
} from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();

  const userEmail = localStorage.getItem("userEmail") || "Student";
  const userRole = localStorage.getItem("userRole") || "Student";

  // Safely parse JSON from localStorage to prevent crashes
  const safeParse = (key) => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const faculty = safeParse("faculty");
  const feedback = safeParse("feedback");

  // Admins see all feedback; Students only see their own
  const myFeedback =
    userRole === "Admin"
      ? feedback
      : feedback.filter((f) => f.student === userEmail);

  const average = myFeedback.length
    ? (
        myFeedback.reduce((sum, f) => sum + Number(f.rating || 0), 0) /
        myFeedback.length
      ).toFixed(1)
    : "0.0";

  // Simplified pending count since myFeedback is already filtered by role
  const pendingCount = myFeedback.filter(
    (f) => (f.status || "Pending") === "Pending"
  ).length;

  const stats = [
    {
      title: "Total Faculty",
      value: faculty.length,
      icon: <FaUsers />
    },
    {
      title: "Total Feedback",
      value: myFeedback.length,
      icon: <FaCommentDots />
    },
    {
      title: "Average Rating",
      value: `${average} / 5`,
      icon: <FaStar />
    },
    {
      title: "Pending Feedback",
      value: pendingCount,
      icon: <FaClock />
    }
  ];

  return (
    <div>
      <div className="welcome">
        <div>
          <h2>Welcome, {userRole}!</h2>
          <p>Manage and monitor faculty feedback.</p>
          <p>{userEmail}</p>
        </div>

        {userRole !== "Admin" && (
          <button
            className="primary-btn"
            onClick={() => navigate("/feedback-form")}
          >
            + Give Feedback
          </button>
        )}
      </div>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>

            <div className="stat-icon">{item.icon}</div>
          </div>
        ))}
      </div>

      <div className="panel">
        <h3>Recent Feedback</h3>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Faculty</th>
                <th>Rating</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {myFeedback.slice(0, 5).map((f, index) => (
                <tr key={f.id || index}>
                  <td>{f.student}</td>
                  <td>{f.faculty}</td>
                  <td>★ {f.rating}</td>
                  <td>{f.date}</td>
                  <td>
                    <span
                      className={`status ${(
                        f.status || "Pending"
                      ).toLowerCase()}`}
                    >
                      {f.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))}

              {myFeedback.length === 0 && (
                <tr>
                  <td colSpan="5">No feedback available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
