import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-primary">
        HealthPredict AI
      </Link>

      <nav className="space-x-4">
        <Link to="/" className="text-gray-600 hover:text-primary">
          Home
        </Link>
        <Link to="/predict" className="text-gray-600 hover:text-primary">
          Diagnosis
        </Link>
      </nav>
    </header>
  );
}
