import React, { useState, useEffect } from "react";

export default function DepartmentReport() {
  const [faculty, setFaculty] = useState([]);
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    const safeParse = (key) => {
      try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
      } catch {
        return [];
      }
    };

    setFaculty(safeParse("faculty"));
    setFeedback(safeParse("feedback"));
  }, []);

  // Filter out empty/undefined departments so keys and rows stay clean
  const departments = [
    ...new Set(faculty.map((f) => f.department).filter(Boolean))
  ];

  return (
    <div className="panel">
      <h3>Department Performance Report</h3>

      <p className="form-description">
        Department-wise feedback analysis.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Department</th>
              <th>Faculty</th>
              <th>Total Feedback</th>
              <th>Average Rating</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((department) => {
              const members = faculty.filter(
                (f) => f.department === department
              );

              const names = members.map((f) => f.name);

              const records = feedback.filter(
                (f) =>
                  names.includes(f.faculty) &&
                  (f.status || "Pending") === "Approved"
              );

              const average = records.length
                ? (
                    records.reduce(
                      (sum, f) => sum + Number(f.rating || 0),
                      0
                    ) / records.length
                  ).toFixed(2)
                : "0.00";

              return (
                <tr key={department}>
                  <td>
                    <strong>{department}</strong>
                  </td>

                  <td>{members.length}</td>

                  <td>{records.length}</td>

                  <td className="star-text">★ {average} / 5</td>
                </tr>
              );
            })}

            {departments.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">
                  No department records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
