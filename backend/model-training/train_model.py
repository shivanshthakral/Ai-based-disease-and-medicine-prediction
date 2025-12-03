import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.calibration import CalibratedClassifierCV
import joblib
import ast
import os

DATA_PATH = "medicine_dataset.csv"  # Keep your dataset here

print("Loading dataset...")
df = pd.read_csv(DATA_PATH)

# Parse symptoms (adjust based on dataset format)
df["symptoms_list"] = df["symptoms"].apply(lambda x: x.split(";") if isinstance(x, str) else [])

mlb = MultiLabelBinarizer()
X = mlb.fit_transform(df["symptoms_list"])
y = df["disease"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print("Training model...")
rf = RandomForestClassifier(n_estimators=200, class_weight="balanced", random_state=42)
calibrated = CalibratedClassifierCV(rf, cv=3, method="isotonic")
calibrated.fit(X_train, y_train)

print("Saving model bundle...")
bundle = {
    "model": calibrated,
    "mlb_classes": list(mlb.classes_)
}

os.makedirs("../model", exist_ok=True)
joblib.dump(bundle, "../model/model_bundle.pkl")

print("Model training complete! Saved to backend/model/model_bundle.pkl")
