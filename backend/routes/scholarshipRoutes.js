import express from "express";
import { getAllScholarships } from "../controllers/scholarshipController.js";
const router = express.Router();
router.get("/", getAllScholarships);
export default router;
