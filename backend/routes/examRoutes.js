import express from "express";
import { getAllExams } from "../controllers/examController.js";
const router = express.Router();
router.get("/", getAllExams);
export default router;
