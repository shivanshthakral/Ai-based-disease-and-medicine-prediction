import React from "react";

export default function HistoryPanel({ history }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
      <h2 className="text-xl font-semibold mb-3">History</h2>

      {(!history || history.length === 0) && (
        <p className="text-gray-500">No previous predictions yet.</p>
      )}

      {history &&
        history.map((item, index) => (
          <div
            key={index}
            className="border p-3 rounded-lg bg-gray-50 mb-2 shadow-sm"
          >
            <p><strong>Disease:</strong> {item.disease}</p>
            <p><strong>Confidence:</strong> {(item.confidence * 100).toFixed(1)}%</p>
            <p className="text-gray-500 text-sm">{item.date}</p>
          </div>
        ))}
    </div>
  );
}
