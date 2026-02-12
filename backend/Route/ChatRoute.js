import express from "express";
import { chatbotController } from "../Controller/Chatbot.js";


const router = express.Router();

// POST → /api/chatbot
router.post("/chatbot", chatbotController);

export default router;
