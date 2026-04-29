import StudentRow from "./StudentRow";

function StudentTable({ students, updateScore }) {
  const totalStudents = students.length;
  const passedStudents = students.filter(s => s.score >= 40).length;
  const avgScore = totalStudents > 0 
    ? (students.reduce((sum, s) => sum + s.score, 0) / totalStudents).toFixed(2)
    : 0;

  return (
    <>
      <div className="stats-container">
        <div className="stat-box">
          <div className="stat-label">TOTAL</div>
          <div className="stat-value">{totalStudents}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">PASSED</div>
          <div className="stat-value">{passedStudents}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">AVG SCORE</div>
          <div className="stat-value">{avgScore}</div>
        </div>
      </div>

      <div className="table-wrapper">
        <div className="table-header-label">STUDENT RECORDS</div>
        <table>
          <thead>
            <tr>
              <th>NAME</th>
              <th>SCORE</th>
              <th>STATUS</th>
              <th>UPDATE</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <StudentRow
                key={student.id}
                student={student}
                updateScore={updateScore}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default StudentTable;
