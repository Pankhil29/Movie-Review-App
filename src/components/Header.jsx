import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-dark text-white py-3 shadow">
      <div className="container d-flex justify-content-between align-items-center">
        <h2 className="mb-0">🎬 Movie Review App</h2>
        <Link to="/addreview" className="btn btn-outline-light">
          + Add Review
        </Link>
      </div>
    </div>
  );
}

export default Header;
