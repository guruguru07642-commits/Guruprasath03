import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";

export default function FeedbackManagement() {
  const [feedback, setFeedback] = useState([]);
  const isAdmin = localStorage.getItem("userRole") === "Admin";

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("feedback") || "[]");
      setFeedback(Array.isArray(data) ? data : []);
    } catch {
      setFeedback([]);
    }
  }, []);

  // Update feedback status
  const updateFeedbackStatus = (id, status) => {
    if (!isAdmin) return;

    setFeedback((prev) => {
      const updatedFeedback = prev.map((f) =>
        f.id === id ? { ...f, status } : f
      );
      localStorage.setItem("feedback", JSON.stringify(updatedFeedback));
      return updatedFeedback;
    });
  };

  // Delete feedback
  const handleDelete = (id) => {
    if (!isAdmin) return;

    if (window.confirm("Are you sure you want to delete this feedback?")) {
      setFeedback((prev) => {
        const updatedFeedback = prev.filter((f) => f.id !== id);
        localStorage.setItem("feedback", JSON.stringify(updatedFeedback));
        return updatedFeedback;
      });
    }
  };

  return (
    <div className="panel">
      <h3>Feedback Management</h3>

      <p className="form-description">
        Manage and review feedback submitted by students.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Faculty</th>
              <th>Rating</th>
              <th>Comments</th>
              <th>Status</th>
              {isAdmin && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {feedback.map((f, index) => (
              <tr key={f.id || index}>
                <td>{f.student}</td>

                <td>{f.faculty}</td>

                <td className="star-text">★ {f.rating}</td>

                <td>{f.comments || "-"}</td>

                <td>
                  <select
                    className="status-select"
                    value={f.status || "Pending"}
                    disabled={!isAdmin}
                    onChange={(e) =>
                      updateFeedbackStatus(f.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>

                {isAdmin && (
                  <td>
                    <button
                      type="button"
                      className="icon-btn danger"
                      aria-label="Delete feedback"
                      onClick={() => handleDelete(f.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                )}
              </tr>
            ))}

            {feedback.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="empty">
                  No feedback records available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
