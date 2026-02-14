import History from "../models/historyModel.js";

export const getHistoryController = async (req, res) => {
  try {
    const history = await History.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: history,
      count: history.length
    });

  } catch (error) {
    console.error("❌ HISTORY ERROR:", error.message);

    return res.status(500).json({
      success: false,
      error: "Failed to fetch history"
    });
  }
};

export const getHistoryByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const historyEntry = await History.findById(id);

    if (!historyEntry) {
      return res.status(404).json({
        success: false,
        error: "History entry not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: historyEntry
    });

  } catch (error) {
    console.error("❌ HISTORY FETCH ERROR:", error.message);

    return res.status(500).json({
      success: false,
      error: "Failed to fetch history entry"
    });
  }
};

export const deleteHistoryController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await History.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        error: "History entry not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "History entry deleted successfully"
    });

  } catch (error) {
    console.error("❌ HISTORY DELETE ERROR:", error.message);

    return res.status(500).json({
      success: false,
      error: "Failed to delete history entry"
    });
  }
};

