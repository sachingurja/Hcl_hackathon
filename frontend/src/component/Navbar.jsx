// src/components/Navbar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: title */}
        <h1
          className="text-2xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          Healthcare Portal
        </h1>

        {/* Right: nav links */}
        <nav className="flex gap-6 text-sm font-medium">
          <NavLink to="/" className="hover:underline">
            Home
          </NavLink>
          <NavLink to="/topics" className="hover:underline">
            Health Topics
          </NavLink>
          <NavLink to="/login" className="hover:underline">
            Login/Signup
          </NavLink>
          <NavLink to="/contact" className="hover:underline">
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
