jsx
import React, { useState, useEffect } from "react";

export default function DepartmentReport() {

  const [faculty, setFaculty] = useState([]);
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {

    const savedFaculty = JSON.parse(
      localStorage.getItem("faculty") || "[]"
    );

    const savedFeedback = JSON.parse(
      localStorage.getItem("feedback") || "[]"
    );

    setFaculty(savedFaculty);
    setFeedback(savedFeedback);

  }, []);

  const departments = [
    ...new Set(faculty.map(f => f.department))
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

            {departments.map(department => {

              const members = faculty.filter(
                f => f.department === department
              );

              const names = members.map(
                f => f.name
              );

              const records = feedback.filter(
                f =>
                  names.includes(f.faculty) &&
                  f.status === "Approved"
              );

              const average = records.length
                ? (
                    records.reduce(
                      (sum, f) =>
                        sum + Number(f.rating),
                      0
                    ) / records.length
                  ).toFixed(2)
                : "0.00";

              return (

                <tr key={department}>

                  <td>
                    <strong>{department}</strong>
                  </td>

                  <td>
                    {members.length}
                  </td>

                  <td>
                    {records.length}
                  </td>

                  <td className="star-text">
                    ★ {average}/5
                  </td>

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