import express from "express";
import { handleGenerateUI } from "../controllers/agentController.js";
import { validateGenerateUI } from "../middleware/validateInput.js";

const router = express.Router();

router.post("/", validateGenerateUI, handleGenerateUI);

export default router;

