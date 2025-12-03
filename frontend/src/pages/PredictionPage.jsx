import React, { useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import SymptomSelector from "../components/SymptomSelector";
import PredictionCard from "../components/PredictionCard";
import MedCard from "../components/MedCard";
import DoctorFinder from "../components/DoctorFinder";
import HistoryPanel from "../components/HistoryPanel";

const API_BASE = "http://127.0.0.1:5000";

export default function PredictionPage() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [meds, setMeds] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const analyzeSymptoms = async () => {
    if (selectedSymptoms.length === 0) {
      alert("Please select at least one symptom.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API_BASE}/predict`, {
        symptoms: selectedSymptoms,
      });

      const preds = res.data.predictions || [];
      const medsResp = res.data.meds || [];

      setPredictions(preds);
      setMeds(medsResp);

      if (preds.length > 0) {
        const top = preds[0];
        const newEntry = {
          disease: top.disease,
          confidence: top.prob,
          date: new Date().toLocaleString(),
        };
        setHistory([newEntry, ...history]);
      }
    } catch (err) {
      console.error("Prediction error:", err);
      alert("Error connecting to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-sky-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Intelligent Symptom Analysis
          </h1>
          <p className="text-slate-600 max-w-2xl">
            Select the symptoms you’re experiencing and our AI engine will
            suggest possible conditions, safe over-the-counter medications,
            and nearby specialists.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr,1.3fr]">
          {/* LEFT COLUMN */}
          <div>
            <SymptomSelector
              selected={selectedSymptoms}
              setSelected={setSelectedSymptoms}
            />

            <button
              onClick={analyzeSymptoms}
              disabled={loading}
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-white font-semibold shadow-soft hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Analyzing..." : "Analyze Symptoms"}
            </button>

            <PredictionCard predictions={predictions} />
            <MedCard meds={meds} />
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            <DoctorFinder />
            <HistoryPanel history={history} />
          </div>
        </div>
      </main>
    </div>
  );
}
