import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import students from "../data/student";

function StudenrDetall({ isFavorite, toggleFavorite }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="page">
        <h2>Student not found with ID: {id}</h2>
        <button onClick={() => navigate("/students")}>Back to Students</button>
      </div>
    );
  }

  const getRank = (gpa) => {
    if (gpa >= 3.6) return "Distinction";
    if (gpa >= 3.2) return "Merit";
    if (gpa >= 2.5) return "Pass";
    return "Needs Improvement";
  };

  return (
    <div className="page detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <h2>{student.name}</h2>
          <button
            className={`fav-btn ${isFavorite(student.id) ? "liked" : ""}`}
            onClick={() => toggleFavorite(student.id)}
          >
            {isFavorite(student.id) ? "★ Favorited" : "☆ Add to Favorites"}
          </button>
        </div>

        <table className="detail-table">
          <tbody>
            <tr>
              <th>Student ID:</th>
              <td>{student.id}</td>
            </tr>
            <tr>
              <th>Major:</th>
              <td>{student.major}</td>
            </tr>
            <tr>
              <th>GPA:</th>
              <td>{student.gpa.toFixed(2)} / 4.00</td>
            </tr>
            <tr>
              <th>Academic Standing:</th>
              <td>{getRank(student.gpa)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudenrDetall;