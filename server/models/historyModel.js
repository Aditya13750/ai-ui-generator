import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    plan: Object,
    code: String,
    explanation: String,
    preview: String,
    userIntent: String
  },
  { timestamps: true }
);

const History = mongoose.model("History", historySchema);

export default History;
