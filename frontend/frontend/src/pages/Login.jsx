import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";

export default function Login({ onLogin }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@") || password.length < 4) {
      setError("Enter valid login details.");
      return;
    }
    onLogin(email, role);
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <FaGraduationCap className="login-icon" />

        <h1>Faculty Feedback</h1>
        <p>Management System</p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Login As</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Student">Student</option>
            <option value="Admin">Admin</option>
          </select>

          {error && (
            <p className="error">{error}</p>
          )}

          <button type="submit" className="primary-btn">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}
