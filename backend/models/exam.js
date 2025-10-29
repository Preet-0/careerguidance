import mongoose from "mongoose";

const examSchema = new mongoose.Schema({
  name: String,
  eligibility: String,
  description: String,
  website: String,
});

export default mongoose.model("Exam", examSchema);
