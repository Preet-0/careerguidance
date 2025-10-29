import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CareerSelection = () => {
  const [standard, setStandard] = useState("");
  const [goal, setGoal] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (standard && goal) {
      navigate(`/career/${goal.toLowerCase()}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 pt-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-700">
        Choose Your Academic Level & Goal
      </h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md space-y-4"
      >
        <div>
          <label className="block text-gray-700 font-medium mb-2">Select Standard:</label>
          <select
            className="w-full border rounded-lg p-2"
            value={standard}
            onChange={(e) => setStandard(e.target.value)}
          >
            <option value="">-- Select --</option>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}th Standard
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Select Goal:</label>
          <select
            className="w-full border rounded-lg p-2"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          >
            <option value="">-- Select --</option>
            <option>Engineering</option>
            <option>Doctor</option>
            <option>CA</option>
            <option>CS</option>
            <option>IPS Officer</option>
            <option>IAS Officer</option>
            <option>Dentist</option>
            <option>Army</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default CareerSelection;
