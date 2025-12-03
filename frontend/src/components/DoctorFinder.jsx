import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://127.0.0.1:5000";

export default function DoctorFinder() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${API_BASE}/doctors`);
        setDoctors(res.data.doctors || []);
      } catch (err) {
        console.error("Doctor fetch error:", err);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-soft p-5">
      <h2 className="text-xl font-semibold text-slate-900 mb-3">
        Nearby Doctors (Mock Data)
      </h2>
      {doctors.length === 0 ? (
        <p className="text-sm text-slate-500">
          Doctors will appear here once loaded.
        </p>
      ) : (
        <ul className="space-y-3">
          {doctors.map((doc, idx) => (
            <li
              key={idx}
              className="border border-slate-100 rounded-xl px-3 py-2 flex flex-col"
            >
              <span className="font-semibold text-slate-900">
                {doc.name}
              </span>
              <span className="text-sm text-slate-600">
                {doc.specialization} · {doc.clinic}
              </span>
              <span className="text-xs text-slate-500">
                {doc.phone} · {doc.distance_km} km away
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
