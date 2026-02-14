/**
 * Input Validation Middleware
 */
export const validateGenerateUI = (req, res, next) => {
  const { message, userIntent, previousPlan } = req.body;
  
  const input = message || userIntent;

  if (!input || typeof input !== "string" || input.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: "User input is required and must be a non-empty string"
    });
  }

  if (previousPlan && typeof previousPlan !== "object") {
    return res.status(400).json({
      success: false,
      error: "previousPlan must be an object"
    });
  }

  next();
};
