import StudentCard from "./studentcard";

export default function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="student-list">
      <h2>Student Details</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}