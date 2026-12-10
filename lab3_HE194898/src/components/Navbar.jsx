import React from "react";
import { NavLink } from "react-router-dom";

function Navbar({ favoriteCount }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">Student Portal</div>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/students" className={({ isActive }) => (isActive ? "active" : "")}>
          Students
        </NavLink>
        <span className="fav-badge">Favorites: {favoriteCount}</span>
      </div>
    </nav>
  );
}

export default Navbar;