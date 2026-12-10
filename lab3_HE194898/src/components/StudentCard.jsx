import React from "react";
import { Link } from "react-router-dom";

function StudentCard({ student, isFavorite, onToggleFavorite }) {
  return (
    <div className="student-card">
      <div className="card-header">
        <span className="student-id">{student.id}</span>
        <button
          className={`fav-btn ${isFavorite ? "liked" : ""}`}
          onClick={() => onToggleFavorite(student.id)}
          title="Toggle favorite"
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      <h3>{student.name}</h3>
      <p>Major: <strong>{student.major}</strong></p>
      <p>GPA: <strong>{student.gpa.toFixed(2)}</strong></p>
      <Link to={`/students/${student.id}`} className="detail-link">
        View Details →
      </Link>
    </div>
  );
}

export default StudentCard;