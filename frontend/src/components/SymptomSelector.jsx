import React, { useState } from "react";

const COMMON_SYMPTOMS = [
  "Fever",
  "Cough",
  "Headache",
  "Fatigue",
  "Shortness of Breath",
  "Chest Pain",
  "Nausea",
  "Dizziness"
];

export default function SymptomSelector({ selected, setSelected }) {

  const toggle = (symptom) => {
    if (selected.includes(symptom)) {
      setSelected(selected.filter((s) => s !== symptom));
    } else {
      setSelected([...selected, symptom]);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-4">
      <h2 className="text-xl font-semibold mb-4">Select Your Symptoms</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {COMMON_SYMPTOMS.map((sym, index) => (
          <button
            key={index}
            onClick={() => toggle(sym)}
            className={`p-3 rounded-lg border ${
              selected.includes(sym)
                ? "bg-primary text-white"
                : "bg-gray-100"
            } hover:shadow-md transition`}
          >
            {sym}
          </button>
        ))}
      </div>
    </div>
  );
}
