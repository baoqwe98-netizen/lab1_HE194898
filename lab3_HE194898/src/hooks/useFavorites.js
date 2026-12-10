import { useState, useEffect } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorite_students");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorite_students", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (studentId) => {
    setFavorites((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const isFavorite = (studentId) => favorites.includes(studentId);

  return { favorites, toggleFavorite, isFavorite };
}