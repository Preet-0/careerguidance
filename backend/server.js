import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import careerRoutes from "./routes/careerRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import scholarshipRoutes from "./routes/scholarshipRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/careers", careerRoutes);

app.use("/api/exams", examRoutes);
app.use("/api/scholarships", scholarshipRoutes);

app.get("/", (req, res) => {
  res.send("Career Guidance Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
