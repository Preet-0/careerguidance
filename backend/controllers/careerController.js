import Career from "../models/career.js";

export const getAllCareers = async (req, res) => {
  try {
    const careers = await Career.find();
    res.json(careers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching careers" });
  }
};
