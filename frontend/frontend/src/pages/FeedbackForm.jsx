jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";

export default function FeedbackForm() {

  const navigate = useNavigate();

  const [faculty, setFaculty] = useState([]);
  const [facultyId, setFacultyId] = useState("");
  const [teaching, setTeaching] = useState(5);
  const [communication, setCommunication] = useState(5);
  const [comments, setComments] = useState("");

  useEffect(() => {
    const savedFaculty = JSON.parse(
      localStorage.getItem("faculty") || "[]"
    );

    setFaculty(savedFaculty);
  }, []);

  const userEmail = localStorage.getItem("userEmail") || "";

  const selected = faculty.find(
    f => f.id === Number(facultyId)
  );

  const rating = (
    (teaching + communication) / 2
  ).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selected) {
      alert("Please select faculty.");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      student: userEmail,
      faculty: selected.name,
      facultyId: selected.id,
      subject: selected.subject,
      teaching,
      communication,
      rating: Number(rating),
      comments,
      date: new Date().toLocaleDateString(),
      status: "Pending"
    };

    const existingFeedback = JSON.parse(
      localStorage.getItem("feedback") || "[]"
    );

    const updatedFeedback = [
      ...existingFeedback,
      newFeedback
    ];

    localStorage.setItem(
      "feedback",
      JSON.stringify(updatedFeedback)
    );

    alert("Feedback submitted successfully!");

    navigate("/my-feedback");
  };

  return (
    <div className="panel feedback-panel">

      <h3>Faculty Feedback Form</h3>

      <p className="form-description">
        Please provide your honest feedback about the faculty.
      </p>

      <form onSubmit={handleSubmit}>

        <div className="form-grid">

          <div className="form-group">

            <label>Faculty Name</label>

            <select
              value={facultyId}
              onChange={e => setFacultyId(e.target.value)}
              required
            >

              <option value="">Select Faculty</option>

              {faculty.map(f => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}

            </select>

            {faculty.length === 0 && (
              <p>Please add faculty details first.</p>
            )}

          </div>

          <div className="form-group">

            <label>Subject</label>

            <input
              value={selected?.subject || ""}
              placeholder="Subject will appear here"
              readOnly
            />

          </div>

        </div>

        <div className="form-group">

          <label>Teaching Quality</label>

          <div className="rating-options">

            {[1, 2, 3, 4, 5].map(n => (
              <button
                type="button"
                key={n}
                className={
                  teaching === n ? "rating-selected" : ""
                }
                onClick={() => setTeaching(n)}
              >
                {n} <FaStar />
              </button>
            ))}

          </div>

        </div>

        <div className="form-group">

          <label>Communication Skills</label>

          <div className="rating-options">

            {[1, 2, 3, 4, 5].map(n => (
              <button
                type="button"
                key={n}
                className={
                  communication === n
                    ? "rating-selected"
                    : ""
                }
                onClick={() => setCommunication(n)}
              >
                {n} <FaStar />
              </button>
            ))}

          </div>

        </div>

        <div className="form-group">

          <label>Comments</label>

          <textarea
            rows="5"
            placeholder="Enter your comments..."
            value={comments}
            onChange={e => setComments(e.target.value)}
          />

        </div>

        <div className="rating-preview">
          Overall Rating:
          <strong> ★ {rating} / 5</strong>
        </div>

        <button
          className="primary-btn"
          type="submit"
          disabled={faculty.length === 0}
        >
          Submit Feedback
        </button> 

      </form>

    </div>
  );
}