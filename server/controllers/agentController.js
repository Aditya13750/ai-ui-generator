import { generateUI } from "../services/uiAgentService.js";
import History from "../models/historyModel.js";

export const handleGenerateUI = async (req, res) => {
  try {
    const { message, userIntent, previousPlan } = req.body;

    const input = message || userIntent;

    if (!input) {
      return res.status(400).json({
        success: false,
        error: "User input is required"
      });
    }

    console.log("INPUT:", input);

    const result = await generateUI(input, previousPlan);

    if (!result.success) {
      return res.status(500).json(result);
    }
    const savedHistory = await History.create({
      plan: result.data.plan,
      code: result.data.code,
      explanation: result.data.explanation,
      preview: result.data.preview,
      userIntent: input
    });

    return res.status(200).json({
      success: true,
      data: {
        ...result.data,
        id: savedHistory._id
      }
    });

  } catch (error) {
    console.error("CONTROLLER ERROR:", error.message);

    return res.status(500).json({
      success: false,
      error: "Server error"
    });
  }
};

