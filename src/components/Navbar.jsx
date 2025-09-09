import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "1rem", background: "#333", color: "#fff" }}>
      <NavLink 
        to="/" 
        style={({ isActive }) => ({ margin: "0 1rem", color: isActive ? "yellow" : "white" })}
      >
        Home
      </NavLink>
      <NavLink 
        to="/users" 
        style={({ isActive }) => ({ margin: "0 1rem", color: isActive ? "yellow" : "white" })}
      >
        Users
      </NavLink>
    </nav>
  );
};

export default Navbar;
