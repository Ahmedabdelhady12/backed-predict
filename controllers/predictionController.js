const { predict } = require("../services/predictionService");

const predictHandler = async (req, res) => {
  try {
    const predictResult = await predict(req.body);
    // predictResult = { success: true, data: { prediction: 2.85 } }
    const predictionValue = predictResult?.data?.prediction;
    if (predictionValue === undefined) {
      throw new Error("لم يتم استخراج التوقع");
    }
    // نرسل رد بسيط ومباشر
    res.json({
      success: true,
        data: {
    prediction: predictionValue
  }
    });
  } catch (err) {
    console.error("Predict error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { predictHandler };