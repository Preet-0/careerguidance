import express from "express";
import { getAllCareers } from "../controllers/careerController.js";
const router = express.Router();

router.get("/", getAllCareers);

export default router;
