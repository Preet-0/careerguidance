import React from "react";
import { Link, useParams } from "react-router-dom";

const CareerDetails = () => {
  const { goal } = useParams();

  const careerData = {
    engineering: {
      description: "Engineering is the application of science and math to solve problems...",
      exams: ["JEE Mains", "JEE Advanced", "GUJCET"],
      scholarships: ["Reliance Foundation Scholarship", "National Means Scholarship"]
    },
  };

  const career = careerData[goal.toLowerCase()];

  return (
    <div className="min-h-screen px-6 py-24">
      {career ? (
        <div className="max-w-3xl mx-auto bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-3xl font-bold text-blue-700 mb-4 capitalize">{goal}</h2>
          <p className="text-gray-700 mb-6">{career.description}</p>
          <h3 className="text-xl font-semibold mb-2">Exams:</h3>
          <ul className="list-disc pl-5 mb-6">
            {career.exams.map((exam, i) => <li key={i}>{exam}</li>)}
          </ul>
          <h3 className="text-xl font-semibold mb-2">Scholarships:</h3>
          <ul className="list-disc pl-5">
            {career.scholarships.map((sch, i) => <li key={i}>{sch}</li>)}
          </ul>
        </div>
      ) : (
        <p className="text-center text-gray-600">No data available for this career.</p>
      )}

      <div className="text-center mt-6">
        <Link to="/careers" className="text-blue-600 hover:underline">
          ← Back to Careers
        </Link>
      </div>
    </div>
  );
};

export default CareerDetails;
