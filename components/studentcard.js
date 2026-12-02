export default function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p><strong>USN:</strong> {student.usn}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Course:</strong> {student.course}</p>

      <button onClick={() => onEdit(student)}>
        Edit
      </button>

      <button onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </div>
  );
}