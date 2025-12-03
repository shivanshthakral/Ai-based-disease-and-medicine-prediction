import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function Home() {
  return (
    <div>
      <Header />

      <main className="max-w-5xl mx-auto p-8">
        <div className="bg-gradient-to-r from-primary to-accent text-white p-12 rounded-xl shadow-xl">
          <h1 className="text-4xl font-bold">AI Disease & Medicine Prediction</h1>
          <p className="text-lg mt-4">
            Enter your symptoms and let our AI predict possible diseases
            and recommend appropriate medicines.
          </p>

          <Link
            to="/predict"
            className="inline-block mt-6 bg-white text-primary font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100"
          >
            Start Diagnosis →
          </Link>
        </div>
      </main>
    </div>
  );
}
