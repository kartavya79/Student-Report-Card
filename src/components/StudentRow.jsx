import { useState } from "react";

function StudentRow({ student, updateScore }) {
  const [editedScore, setEditedScore] = useState(student.score);
  const status = editedScore >= 40 ? "Pass" : "Fail";

  const handleSave = () => {
    updateScore(student.id, editedScore);
  };

  return (
    <tr className={status === "Pass" ? "row-pass" : "row-fail"}>
      <td className="name-cell">{student.name}</td>
      <td className="score-cell">
        <span className="score-value">{editedScore}</span>
      </td>
      <td className="status-cell">
        <span className={status === "Pass" ? "status-pass" : "status-fail"}>
          {status}
        </span>
      </td>
      <td className="input-cell">
        <input
          type="number"
          value={editedScore}
          onChange={(e) => setEditedScore(Number(e.target.value))}
          className="update-input"
        />
      </td>
      <td className="action-cell">
        <button 
          className="save-btn" 
          onClick={handleSave}
          disabled={editedScore === student.score}
        >
          SAVE
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;
