import React, { useState, useEffect } from "react";

export default function FacultyReport() {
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

  const getReport = (name) => {
    const records = feedback.filter(
      (f) => f.faculty === name && (f.status || "Pending") === "Approved"
    );

    const averageNum = records.length
      ? records.reduce((sum, f) => sum + Number(f.rating || 0), 0) /
        records.length
      : 0;

    return {
      total: records.length,
      average: averageNum.toFixed(2),
      percentage: Math.min(100, Math.max(0, averageNum * 20))
    };
  };

  return (
    <div className="panel">
      <h3>Faculty Performance Report</h3>

      <p className="form-description">
        Average rating and total approved feedback for each faculty.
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
            {faculty.map((f, index) => {
              const report = getReport(f.name);

              return (
                <tr key={f.id || index}>
                  <td>
                    <strong>{f.name}</strong>
                  </td>

                  <td className="star-text">★ {report.average} / 5</td>

                  <td>{report.total}</td>

                  <td>
                    <div className="rating-bar">
                      <div
                        style={{
                          width: `${report.percentage}%`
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
