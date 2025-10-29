import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema({
  name: String,
  eligibility: String,
  reward: String,
  website: String,
});

export default mongoose.model("Scholarship", scholarshipSchema);
