import React from "react";
import { useNavigate } from "react-router-dom";
import students from "../data/student";

function Home({ favorites }) {
  const navigate = useNavigate();

  const totalStudents = students.length;
  const avgGpa = (
    students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
  ).toFixed(2);
  const topStudents = students.filter((s) => s.gpa >= 3.8).length;

  return (
    <div className="page home-page">
      <h1>Student Management System</h1>
      <p>Welcome to the portal for browsing student profiles and academic performance.</p>

      <div className="stats-grid">
        <div className="stat-box">
          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>
        <div className="stat-box">
          <h2>{avgGpa}</h2>
          <p>Average GPA</p>
        </div>
        <div className="stat-box">
          <h2>{topStudents}</h2>
          <p>Honor Students (≥ 3.8)</p>
        </div>
        <div className="stat-box">
          <h2>{favorites.length}</h2>
          <p>Favorites</p>
        </div>
      </div>

      <button className="primary-btn" onClick={() => navigate("/students")}>
        Browse Students
      </button>
    </div>
  );
}

export default Home;