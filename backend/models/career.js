import mongoose from "mongoose";

const careerSchema = new mongoose.Schema({
  name: String,
  description: String,
  exams: [String],
  scholarships: [String],
});

const Career = mongoose.model("Career", careerSchema);
export default Career;
