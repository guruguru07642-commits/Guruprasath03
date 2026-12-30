jsx
import React, { useState, useEffect } from "react";

export default function FacultyReport() {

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

  const getReport = (name) => {

    const records = feedback.filter(
      f =>
        f.faculty === name &&
        f.status === "Approved"
    );

    const average = records.length
      ? (
          records.reduce(
            (sum, f) => sum + Number(f.rating),
            0
          ) / records.length
        ).toFixed(2)
      : "0.00";

    return {
      total: records.length,
      average
    };
  };

  return (

    <div className="panel">

      <h3>Faculty Performance Report</h3>

      <p className="form-description">
        Average rating and total approved feedback
        for each faculty.
      </p>

      <div className="table-wrap">

        <table>

          <thead>
            <tr>
              <th>Faculty Name</th>
              <th>Average Rating</th>
              <th>Total Feedback</th>
              <th>Performance</th>
            </tr>
          </thead>

          <tbody>

            {faculty.map(f => {

              const report = getReport(f.name);

              return (

                <tr key={f.id}>

                  <td>
                    <strong>{f.name}</strong>
                  </td>

                  <td className="star-text">
                    ★ {report.average}/5
                  </td>

                  <td>
                    {report.total}
                  </td>

                  <td>

                    <div className="rating-bar">

                      <div
                        style={{
                          width: `${
                            Number(report.average) * 20
                          }%`
                        }}
                      />

                    </div>

                  </td>

                </tr>

              );

            })}

            {faculty.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">
                  No faculty records available.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}