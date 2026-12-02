"use client";

import { useState } from "react";
import StudentForm from "@/components/studentform";
import StudentList from "@/components/studentlist";
import SearchBar from "@/components/searchbar";

type Student = {
  id: number;
  name: string;
  usn: string;
  email: string;
  course: string;
};

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  function addStudent(student: Omit<Student, "id">) {
    const duplicate = students.some(
      (s) => s.usn.toLowerCase() === student.usn.toLowerCase()
    );

    if (duplicate) {
      alert("This USN already exists!");
      return;
    }

    setStudents([
      ...students,
      {
        id: Date.now(),
        ...student
      }
    ]);
  }

  function updateStudent(updatedStudent: Omit<Student, "id">) {
    const duplicate = students.some(
      (s) =>
        s.usn.toLowerCase() === updatedStudent.usn.toLowerCase() &&
        s.id !== editingStudent?.id
    );

    if (duplicate) {
      alert("This USN already exists!");
      return;
    }

    setStudents(
      students.map((student) =>
        student.id === editingStudent?.id
          ? { ...updatedStudent, id: student.id }
          : student
      )
    );

    setEditingStudent(null);
  }

  function deleteStudent(id: number) {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));

      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }
    }
  }

  function handleSubmit(student: Omit<Student, "id">) {
    if (editingStudent) {
      updateStudent(student);
    } else {
      addStudent(student);
    }
  }

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.usn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <h1>Student Management System</h1>

      <StudentForm
        onSubmit={handleSubmit}
        editingStudent={editingStudent}
        onCancel={() => setEditingStudent(null)}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <StudentList
        students={filteredStudents}
        onEdit={setEditingStudent}
        onDelete={deleteStudent}
      />

      <p>Total Students: {students.length}</p>
    </main>
  );
}