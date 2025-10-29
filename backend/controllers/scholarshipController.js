import Scholarship from "../models/Scholarship.js";

export const getAllScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ message: "Error fetching scholarships" });
  }
};
