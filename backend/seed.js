// seed.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import Career from "./models/Career.js";
import Exam from "./models/Exam.js";
import Scholarship from "./models/Scholarship.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const careers = [
  {
    name: "Engineering",
    description: "Engineering is the application of science and math to solve problems...",
    exams: ["JEE Mains", "JEE Advanced", "GUJCET"],
    scholarships: ["Reliance Foundation Scholarship", "National Means Scholarship"]
  },
  {
    name: "Doctor",
    description: "Doctor or medical professional career path ...",
    exams: ["NEET"],
    scholarships: ["AIIMS Scholarship", "State Medical Scholarship"]
  },
  // add more as needed
];

const exams = [
  { name: "JEE Mains", eligibility: "After 12th (PCM)", description: "National engineering entrance exam", website: "https://jeemain.nta.nic.in/" },
  { name: "NEET", eligibility: "After 12th (PCB)", description: "National medical entrance exam", website: "https://ntaneet.nic.in/" },
];

const scholarships = [
  { name: "Reliance Foundation Scholarship", eligibility: "Merit & need", reward: "Varies", website: "https://reliancefoundation.org" },
  { name: "National Means Scholarship", eligibility: "Low family income", reward: "Monthly stipend", website: "https://scholarships.gov.in" },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to DB");

    // Clean existing
    await Career.deleteMany({});
    await Exam.deleteMany({});
    await Scholarship.deleteMany({});

    // Insert
    await Career.insertMany(careers);
    await Exam.insertMany(exams);
    await Scholarship.insertMany(scholarships);

    console.log("Seed data inserted");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
