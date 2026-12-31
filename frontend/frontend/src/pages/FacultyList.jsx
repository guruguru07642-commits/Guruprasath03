import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";

export default function FacultyList() {
  const [faculty, setFaculty] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("faculty") || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    department: "",
    subject: ""
  });

  const isAdmin = localStorage.getItem("userRole") === "Admin";

  useEffect(() => {
    localStorage.setItem("faculty", JSON.stringify(faculty));
  }, [faculty]);

  const filtered = faculty.filter((f) =>
    `${f.name || ""} ${f.department || ""} ${f.subject || ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanedForm = {
      name: form.name.trim(),
      department: form.department.trim(),
      subject: form.subject.trim()
    };

    if (!cleanedForm.name || !cleanedForm.department || !cleanedForm.subject) {
      return;
    }

    if (editId !== null) {
      setFaculty((prev) =>
        prev.map((f) => (f.id === editId ? { ...f, ...cleanedForm } : f))
      );
    } else {
      const newFaculty = {
        id: Date.now(),
        ...cleanedForm
      };

      setFaculty((prev) => [...prev, newFaculty]);
    }

    setForm({
      name: "",
      department: "",
      subject: ""
    });

    setEditId(null);
    setShowForm(false);
  };

  const editFaculty = (f) => {
    setForm({
      name: f.name || "",
      department: f.department || "",
      subject: f.subject || ""
    });

    setEditId(f.id);
    setShowForm(true);
  };

  const deleteFaculty = (id) => {
    if (window.confirm("Are you sure you want to delete this faculty member?")) {
      setFaculty((prev) => prev.filter((f) => f.id !== id));

      // Reset form if the deleted item was currently being edited
      if (editId === id) {
        setEditId(null);
        setShowForm(false);
        setForm({ name: "", department: "", subject: "" });
      }
    }
  };

  return (
    <div>
      <div className="page-actions">
        <div className="search-box">
          <FaSearch />

          <input
            placeholder="Search faculty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {isAdmin && (
          <button
            type="button"
            className="primary-btn"
            onClick={() => {
              setForm({
                name: "",
                department: "",
                subject: ""
              });

              setEditId(null);
              setShowForm((prev) => !prev);
            }}
          >
            + Add Faculty
          </button>
        )}
      </div>

      {isAdmin && showForm && (
        <form className="panel" onSubmit={handleSubmit}>
          <h3>{editId !== null ? "Edit Faculty" : "Add Faculty"}</h3>

          <div className="form-grid">
            <input
              placeholder="Faculty Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              placeholder="Department"
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value })
              }
              required
            />

            <input
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="primary-btn">
            Save Faculty
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setShowForm(false);
              setEditId(null);
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="panel">
        <h3>Faculty Members</h3>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Faculty Name</th>
                <th>Department</th>
                <th>Subject</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>

            <tbody>
              {filtered.map((f, index) => (
                <tr key={f.id || index}>
                  <td>{f.name}</td>
                  <td>{f.department}</td>
                  <td>{f.subject}</td>

                  {isAdmin && (
                    <td>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Edit ${f.name}`}
                        onClick={() => editFaculty(f)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        type="button"
                        className="icon-btn danger"
                        aria-label={`Delete ${f.name}`}
                        onClick={() => deleteFaculty(f.id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  )}
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 4 : 3}>No faculty found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
