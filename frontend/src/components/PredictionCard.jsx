import React from "react";

export default function PredictionCard({ predictions }) {
  if (!predictions || predictions.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
      <h2 className="text-xl font-semibold mb-3">Predicted Diseases</h2>

      {predictions.map((p, index) => (
        <div
          key={index}
          className="flex justify-between items-center p-3 rounded-lg bg-gray-50 mb-2 border"
        >
          <span className="font-medium text-gray-700">{p.disease}</span>
          <span className="text-primary font-semibold">
            {(p.prob * 100).toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
}
