"use client";

import { useState, useEffect } from "react";

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [name, setName] = useState("");
  const [usn, setUsn] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setUsn(editingStudent.usn);
      setEmail(editingStudent.email);
      setCourse(editingStudent.course);
    } else {
      setName("");
      setUsn("");
      setEmail("");
      setCourse("");
    }
  }, [editingStudent]);

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      name,
      usn,
      email,
      course
    });

    if (!editingStudent) {
      setName("");
      setUsn("");
      setEmail("");
      setCourse("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="USN"
        value={usn}
        onChange={(e) => setUsn(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        required
      />

      <button type="submit">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>

      {editingStudent && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}