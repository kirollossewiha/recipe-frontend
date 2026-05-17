import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="nav">
      <Link className="nav__brand" to="/">Recipe App</Link>
      <nav className="nav__links">
        <NavLink to="/" end>Recipes</NavLink>
      </nav>
    </header>
  );
}
