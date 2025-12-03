import React from "react";

export default function MedCard({ meds }) {
  if (!meds || meds.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
      <h2 className="text-xl font-semibold mb-3">Recommended Medicines</h2>

      {meds.map((med, index) => (
        <div
          key={index}
          className="border rounded-lg p-4 bg-gray-50 shadow-sm mb-3"
        >
          <p><strong>Name:</strong> {med.name}</p>
          <p><strong>Dosage:</strong> {med.dosage}</p>
          <p><strong>Frequency:</strong> {med.frequency}</p>

          {med.warning && (
            <p className="text-red-500 mt-2">
              <strong>⚠ Warning:</strong> {med.warning}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
