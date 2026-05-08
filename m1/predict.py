import warnings
warnings.filterwarnings("ignore")

import sys
import json
import joblib
import pandas as pd
import os

# ========== قاموس تحويل النصوص إلى أرقام (أول 28 فيتشر + بعض الحقول الإضافية) ==========
TEXT_TO_NUMERIC_MAP = {
    "Gender": {"Male": 0, "Female": 1},
    "Family Economic Status (Self-assessment)": {"Low": 0, "Medium": 1, "High": 2},
    "Parents Employment Status": {"Both work": 0, "One works": 1, "Neither works": 2},
    "Father's Education Level": {
        "Less than high school": 0,
        "High school / Diploma": 1,
        "University": 2,
        "Postgraduate": 4          # تحقق من بياناتك، قد يكون 3
    },
    "Mother's Education Level": {
        "Less than high school": 0,
        "High school / Diploma": 1,
        "University": 2,
        "Postgraduate": 3
    },
    "Daily Travel Time to College (Minutes)": {
        "Less than 30 min": 15,
        "30-60 min": 45,
        "More than an hour": 75
    },
    "Current GPA": {
        "Less than 2.0": 0, "2.0 - 2.5": 1, "2.5 - 3.0": 2,
        "3.0 - 3.5": 3, "More than 3.5": 4
    },
    "Registered Credit Hours This Semester": {
        "Less than 12 hours": 0, "12-15 hours": 1, "More than 15 hours": 2
    },
    "Previous Course Attempts": {
        "None": 0, "One course": 1, "Two courses": 2, "More than two courses": 3
    },
    "Lecture and Tutorial Attendance Rate": {
        "Always attend": 0, "Often attend": 1, "Sometimes attend": 2, "Rarely attend": 3
    },
    "Clarity of Teaching and Availability of Learning Resources": {
        "Very low": 0, "Low": 1, "Medium": 2, "High": 3, "Very high": 4
    },
    "Overall Satisfaction with Current Major": {
        "Very dissatisfied": 0, "Dissatisfied": 1, "Neutral": 2,
        "Satisfied": 3, "Very satisfied": 4
    },
    "Average Daily Study Hours": {
        "Less than 1 hour": 0, "1-2 hours": 1, "3-4 hours": 2, "More than 4 hours": 3
    },
    "Daily Sleep Hours": {
        "Less than 5 hours": 0, "5-7 hours": 1, "7-9 hours": 2, "More than 9 hours": 3
    },
    "Daily Internet / Social Media Usage Hours (Non-study)": {
        "Less than 1 hour": 0, "1-3 hours": 1, "4-6 hours": 2, "More than 6 hours": 3
    },
    "Using a Schedule or Time Management Plan": {
        "Yes, regularly": 0, "Sometimes": 1, "Rarely": 2, "Not at all": 3
    },
    "Classroom Participation": {
        "Very active": 0, "Moderately active": 1, "Slightly active": 2, "I never participate": 3
    },
    "Library / Electronic Resources Usage": {
        "Always": 0, "Sometimes": 1, "Rarely": 2, "Not at all": 3
    },
    "Self-learning Motivation Level": {
    "Very weak": 0,
    "Weak": 1,
    "Medium": 2,
    "Strong": 3,
    "Very strong": 4
},
    "Self-confidence in Academic Success": {
        "Very weak": 0, "Weak": 1, "Medium": 2, "Strong": 3, "Very strong": 4
    },
    "Exam Anxiety / Stress Level": {
        "Very low": 0, "Low": 1, "Medium": 2, "High": 3, "Very high": 4
    },
    "Ability to Manage Academic Stress": {
        "Very weak": 0, "Weak": 1, "Medium": 2, "Good": 3, "Excellent": 4
    },
   "Study Skills (Note-taking and Organization)": {
    "Very weak": 0,
    "Weak": 1,
    "Medium": 2,
    "Good": 3,
    "Excellent": 4
     },
    "Closest Personality Trait (Big Five)": {
        "Open to new experiences": 0, "Organized and committed": 1,
        "Social and outgoing": 2, "Cooperative and accepting of others": 3,
        "Emotionally stable": 4
    },
    "Psychological / Moral Support from Family or Friends": {
        "Always": 0, "Sometimes": 1, "Rarely": 2, "Not at all": 3
    },
    "Evaluation of Current Academic Performance": {
        "Very dissatisfied": 0, "Dissatisfied": 1, "Neutral": 2,
        "Satisfied": 3, "Very satisfied": 4
    },
    "Expected GPA at End of Semester": {
        "Less than 2.0": 0, "2.0 - 2.5": 1, "2.5 - 3.0": 2,
        "3.0 - 3.5": 3, "More than 3.5": 4
    },
    "Weekly Working Hours (Part-time Job)": {
    "None": 0,
    "1-10 hours": 1,
    "11-20 hours": 2,
    "More than 20 hours": 3
    },
    # الحقول الإضافية التي قد ترسلها الفرونت لكنها ليست في النموذج (سيتم تجاهلها لأن reindex يملؤها بصفر)
    "Age": {"Less than 18": 0, "18–20": 1, "21–23": 2, "More than 23": 3},
    "Marital Status": {"Single": 0, "Married": 1},
    "Number of Siblings": {"None": 0, "1–2": 1, "3–4": 2, "More than 4": 3},
    "Living Arrangement During Study": {
        "With family": 0, "In university housing": 1, "With friends": 2, "Alone": 3
    },
    "Preferred Study Style": {
        "Individual": 0, "Group": 1, "Using summaries": 2,
        "Using educational videos": 3, "A mix of multiple styles": 4
    },
    "Participation in Student or Volunteer Activities": {
        "Yes, more than one activity": 0, "Yes, one activity": 1,
        "Not currently": 2, "Never participated": 3
    },
    "Study Pattern During Semester": {
        "From the first day": 0, "From the middle": 1,
        "From the last quarter": 2, "Right before exams": 3
    },
    "Academic Passion Level": {"Low": 0, "Medium": 1, "High": 2, "Very High": 3},
    "Study Concentration Level": {"Very low": 0, "Low": 1, "Medium": 2, "High": 3, "Very high": 4},
}

def convert_text_to_numeric(data):
    """تحويل النصوص إلى أرقام باستخدام القاموس"""
    converted = {}
    for key, value in data.items():
        if key in TEXT_TO_NUMERIC_MAP and isinstance(value, str):
            mapped = TEXT_TO_NUMERIC_MAP[key].get(value)
            if mapped is not None:
                converted[key] = mapped
            else:
                # قيمة غير متوقعة، نعين 0 ونسجل تحذير
                print(f"Warning: Unexpected value '{value}' for '{key}', using 0", file=sys.stderr)
                converted[key] = 0
        else:
            converted[key] = value
    return converted

# =========================
# قراءة المدخلات
# =========================
try:
    raw = sys.stdin.read()
    input_data = json.loads(raw)

    model_number = input_data.get("model")
    if not model_number:
        print(json.dumps({"success": False, "error": "model is required"}))
        sys.exit(1)

    input_data.pop("model", None)

    # تحويل النصوص إلى أرقام
    input_data = convert_text_to_numeric(input_data)

except Exception as e:
    print(json.dumps({"success": False, "error": f"Failed to read input JSON: {str(e)}"}))
    sys.exit(1)

# =========================
# تحميل النموذج
# =========================
try:
    BASE_DIR = os.path.dirname(__file__)
    MODEL_PATH = os.path.join(BASE_DIR, "m1_models", f"model_{model_number}.pkl")
    pkg = joblib.load(MODEL_PATH)
    model = pkg["model"]
    columns = pkg["columns"]
except Exception as e:
    print(json.dumps({"success": False, "error": f"Failed to load model: {str(e)}"}))
    sys.exit(1)

# =========================
# إعداد DataFrame
# =========================
try:
    df = pd.DataFrame([input_data])
    # أي عمود غير موجود في النموذج سيتم ملؤه بـ 0
    df = df.reindex(columns=columns, fill_value=0)
except Exception as e:
    print(json.dumps({"success": False, "error": f"Failed to prepare dataframe: {str(e)}"}))
    sys.exit(1)

# =========================
# التنبؤ
# =========================
try:
    pred = model.predict(df)[0]
    pred = round(float(pred), 2)
    print(json.dumps({"success": True, "data": {"prediction": pred}}))
except Exception as e:
    print(json.dumps({"success": False, "error": f"Prediction failed: {str(e)}"}))
    sys.exit(1)