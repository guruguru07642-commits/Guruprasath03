jsx
import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";

export default function FeedbackManagement() {

  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    const savedFeedback = JSON.parse(
      localStorage.getItem("feedback") || "[]"
    );

    setFeedback(savedFeedback);
  }, []);

  // Update feedback status
  const updateFeedbackStatus = (id, status) => {

    const updatedFeedback = feedback.map(f =>
      f.id === id
        ? { ...f, status }
        : f
    );

    setFeedback(updatedFeedback);

    localStorage.setItem(
      "feedback",
      JSON.stringify(updatedFeedback)
    );
  };

  // Delete feedback
  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this feedback?"
      )
    ) {

      const updatedFeedback = feedback.filter(
        f => f.id !== id
      );

      setFeedback(updatedFeedback);

      localStorage.setItem(
        "feedback",
        JSON.stringify(updatedFeedback)
      );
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
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {feedback.map(f => (

              <tr key={f.id}>

                <td>{f.student}</td>

                <td>{f.faculty}</td>

                <td className="star-text">
                  ★ {f.rating}
                </td>

                <td>{f.comments || "-"}</td>

                <td>

                  <select
                    className="status-select"
                    value={f.status || "Pending"}
                    onChange={e =>
                      updateFeedbackStatus(
                        f.id,
                        e.target.value
                      )
                    }
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Approved">
                      Approved
                    </option>

                    <option value="Rejected">
                      Rejected
                    </option>

                  </select>

                </td>

                <td>

                  <button
                    className="icon-btn danger"
                    onClick={() => handleDelete(f.id)}
                  >
                    <FaTrash />
                  </button>

                </td>

              </tr>

            ))}

            {feedback.length === 0 && (

              <tr>
                <td colSpan="6" className="empty">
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