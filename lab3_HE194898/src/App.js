import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudenrDetall from "./pages/StudenrDetall";
import { useFavorites } from "./hooks/useFavorites";
import "./App.css";

function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <Router>
      <div className="app-container">
        <Navbar favoriteCount={favorites.length} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home favorites={favorites} />} />
            <Route
              path="/students"
              element={
                <Students
                  isFavorite={isFavorite}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/students/:id"
              element={
                <StudenrDetall
                  isFavorite={isFavorite}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;