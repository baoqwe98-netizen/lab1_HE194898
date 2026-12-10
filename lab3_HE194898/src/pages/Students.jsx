import React, { useState, useMemo } from "react";
import studentsData from "../data/student";
import StudentCard from "../components/StudentCard";
import Pagination from "../components/Pagination";

function Students({ isFavorite, toggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMajor, setSelectedMajor] = useState("ALL");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  const filteredStudents = useMemo(() => {
    return studentsData.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMajor =
        selectedMajor === "ALL" || student.major === selectedMajor;
      const matchesFav = !onlyFavorites || isFavorite(student.id);

      return matchesSearch && matchesMajor && matchesFav;
    });
  }, [searchTerm, selectedMajor, onlyFavorites, isFavorite]);

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const currentStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <div className="page students-page">
      <h2>Students List ({filteredStudents.length})</h2>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by name or ID (e.g. HE170001)..."
          value={searchTerm}
          onChange={(e) => handleFilterChange(setSearchTerm)(e.target.value)}
        />

        <select
          value={selectedMajor}
          onChange={(e) => handleFilterChange(setSelectedMajor)(e.target.value)}
        >
          <option value="ALL">All Majors</option>
          <option value="SE">Software Engineering (SE)</option>
          <option value="BA">Business Administration (BA)</option>
          <option value="MC">Multimedia Communication (MC)</option>
        </select>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => handleFilterChange(setOnlyFavorites)(e.target.checked)}
          />
          Favorites only
        </label>
      </div>

      {currentStudents.length > 0 ? (
        <div className="student-grid">
          {currentStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavorite={isFavorite(student.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <p className="empty-msg">No matching students found.</p>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default Students;