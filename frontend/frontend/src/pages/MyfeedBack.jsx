import React, { useState, useEffect } from "react";

export default function MyFeedback() {
  const [myFeedback, setMyFeedback] = useState([]);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("feedback") || "[]");
      const feedback = Array.isArray(data) ? data : [];
      const userEmail = localStorage.getItem("userEmail");

      const filteredFeedback = userEmail
        ? feedback.filter((f) => f.student === userEmail)
        : [];

      setMyFeedback(filteredFeedback);
    } catch {
      setMyFeedback([]);
    }
  }, []);

  return (
    <div className="panel">
      <h3>My Feedback History</h3>

      <p className="form-description">
        View your submitted faculty feedback.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Rating</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {myFeedback.map((f, index) => (
              <tr key={f.id || index}>
                <td>{f.faculty}</td>

                <td>{f.subject || "-"}</td>

                <td>{f.date || "-"}</td>

                <td className="star-text">★ {f.rating}/5</td>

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
                <td colSpan="5" className="empty">
                  You have not submitted any feedback yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
