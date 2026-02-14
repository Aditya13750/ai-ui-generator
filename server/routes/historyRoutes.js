import express from "express";
import {
  getHistoryController,
  getHistoryByIdController,
  deleteHistoryController
} from "../controllers/historyController.js";

const router = express.Router();

router.get("/", getHistoryController);
router.get("/:id", getHistoryByIdController);
router.delete("/:id", deleteHistoryController);

export default router;

