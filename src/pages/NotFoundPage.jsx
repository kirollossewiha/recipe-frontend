import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="stack">
      <h1>Page not found</h1>
      <Link className="btn btn--secondary" to="/">Go home</Link>
    </div>
  );
}
