function encodeInput(data) {
  return {
    "Gender": data.gender === "Male" ? 1 : 0,

    "Family Economic Status (Self-assessment)": {
      "Low": 0, "Medium": 1, "High": 2
    }[data.economicStatus] || 0,

    "Parents Employment Status": {
      "Neither works": 0,
      "One works": 1,
      "Both work": 2
    }[data.parentsEmployment] || 0,

    "Father's Education Level": {
      "Less than high school": 0,
      "High school / Diploma": 1,
      "University": 2,
      "Postgraduate": 3
    }[data.fatherEducation] || 0,

    "Mother's Education Level": {
      "Less than high school": 0,
      "High school / Diploma": 1,
      "University": 2,
      "Postgraduate": 3
    }[data.motherEducation] || 0,

    "Daily Travel Time to College (Minutes)": Number(data.travelTime) || 0,
    "Current GPA": Number(data.currentGPA) || 0,
    "Registered Credit Hours This Semester": Number(data.creditHours) || 0,
    "Previous Course Attempts": Number(data.attempts) || 0,
    "Lecture and Tutorial Attendance Rate": Number(data.attendance) || 0,

    "Clarity of Teaching and Availability of Learning Resources": {
      "Very low": 0, "Low": 1, "Medium": 2, "High": 3, "Very high": 4
    }[data.teachingQuality] || 0,

    "Overall Satisfaction with Current Major": {
      "Very dissatisfied": 0,
      "Dissatisfied": 1,
      "Neutral": 2,
      "Satisfied": 3,
      "Very satisfied": 4
    }[data.satisfaction] || 0,

    "Average Daily Study Hours": Number(data.studyHours) || 0,
    "Daily Sleep Hours": Number(data.sleepHours) || 0,
    "Daily Internet / Social Media Usage Hours (Non-study)": Number(data.socialHours) || 0,

    "Using a Schedule or Time Management Plan": data.timeManagement === "Yes, regularly" ? 1 : 0,

    "Classroom Participation": {
      "Very active": 3,
      "Moderately active": 2,
      "Slightly active": 1,
      "I never participate": 0
    }[data.participation] || 0,

    "Library / Electronic Resources Usage": {
      "Always": 3,
      "Sometimes": 2,
      "Rarely": 1,
      "Not at all": 0
    }[data.libraryUsage] || 0,

    "Weekly Working Hours (Part-time Job)": Number(data.workHours) || 0,

    "Self-learning Motivation Level": {
      "Low": 0, "Medium": 1, "High": 2, "Very High": 3
    }[data.motivation] || 0,

    "Self-confidence in Academic Success": {
      "Very weak": 0, "Weak": 1, "Medium": 2, "Strong": 3, "Very strong": 4
    }[data.confidence] || 0,

    "Exam Anxiety / Stress Level": {
      "Very low": 0, "Low": 1, "Medium": 2, "High": 3, "Very high": 4
    }[data.stress] || 0,

    "Ability to Manage Academic Stress": {
      "Very weak": 0, "Weak": 1, "Medium": 2, "Good": 3, "Excellent": 4
    }[data.stressManagement] || 0,

    "Study Skills (Note-taking and Organization)": {
      "Poor": 0, "Average": 1, "Good": 2
    }[data.studySkills] || 0,

    "Closest Personality Trait (Big Five)": {
      "Open to new experiences": 0,
      "Organized and committed": 1,
      "Social and outgoing": 2,
      "Cooperative and accepting of others": 3,
      "Emotionally stable": 4
    }[data.personality] || 0,

    "Psychological / Moral Support from Family or Friends": {
      "Always": 3,
      "Sometimes": 2,
      "Rarely": 1,
      "Not at all": 0
    }[data.support] || 0,

    "Evaluation of Current Academic Performance": {
      "Very dissatisfied": 0,
      "Dissatisfied": 1,
      "Neutral": 2,
      "Satisfied": 3,
      "Very satisfied": 4
    }[data.selfEvaluation] || 0,

    "Expected GPA at End of Semester": Number(data.expectedGPA) || 0
  };
}