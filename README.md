# 🧠 AI-Based Disease & Medicine Prediction System

An end-to-end **AI-powered clinical decision support system** that predicts likely diseases from patient symptoms and recommends relevant medicines, precautions, and nearby specialists.

Built as a **minor project** (planned to become a **major capstone**) using:

- 🌐 Frontend: **React + Vite + Tailwind CSS**
- 🔥 Backend: **Flask (Python)**
- 🤖 Machine Learning: **Scikit-learn / classical ML models**
- 📊 Data: Symptom–disease & medicine recommendation datasets (Kaggle + custom)
- ☁️ Future: Firebase / cloud deployment, authentication, real user profiles

---

## ✨ Key Features

- **Symptom-based Disease Prediction**
  - Users select multiple symptoms (fever, cough, headache, chest pain, etc.)
  - ML model outputs **top probable diseases with confidence scores**

- **Personalized Medicine Recommendation**
  - For each predicted disease, the system suggests:
    - Commonly used medicines
    - Dosage & usage frequency (non-prescription, informational only)
    - Basic precautions & lifestyle advice

- **Doctor Recommendation (Mock / Future Live)**
  - Shows **nearby doctors & specialists** relevant to the predicted disease
  - Speciality, clinic, distance & contact details
  - Currently uses mock data → can be plugged into real hospital API or Google Maps

- **History Panel**
  - Keeps a local history of previous predictions
  - Stores disease, confidence and timestamp for quick review

- **Modern UI**
  - Clean **dashboard-style interface**
  - Mobile-responsive layout with cards, gradients, shadows and smooth interactions
  - Clear separation between **Home** and **Diagnosis** pages

- **API-First Architecture**
  - Frontend consumes a clean REST API (`/predict`, `/doctors`, `/health`)
  - Easy to connect with mobile apps or other systems later

---

## 🏗️ System Architecture

**High-level flow:**

1. User selects symptoms on **React frontend**
2. Frontend sends a POST request to **Flask backend `/predict`**
3. Backend:
   - Encodes symptoms using the feature pipeline
   - Passes them to the **trained ML model**
   - Fetches corresponding medicines from mapping files
4. Backend returns:
   - `predictions`: list of diseases + probabilities
   - `meds`: list of recommended medicines
5. Frontend displays:
   - Predicted diagnosis card
   - Medicine cards
   - Nearby doctors + history

---

## 🗂️ Project Structure

```bash
Ai-based-disease-and-medicine-prediction/
├── backend/
│   ├── app.py                 # Flask API
│   ├── model/
│   │   └── model_bundle_placeholder.pkl  # Trained model placeholder
│   ├── utils/
│   │   └── disease_to_meds.json         # Disease → medicines mapping
│   ├── model-training/       # (Planned) Jupyter notebook & scripts to train model
│   └── requirements.txt      # Backend dependencies
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── index.css
│       ├── components/
│       │   ├── Header.jsx
│       │   ├── SymptomSelector.jsx
│       │   ├── PredictionCard.jsx
│       │   ├── MedCard.jsx
│       │   ├── DoctorFinder.jsx
│       │   └── HistoryPanel.jsx
│       └── pages/
│           ├── Home.jsx
│           └── PredictionPage.jsx
│
├── docs/                     # (Planned) design docs, reports, screenshots
├── infra/                    # (Planned) deployment configs, Docker, CI/CD
└── .gitignore
