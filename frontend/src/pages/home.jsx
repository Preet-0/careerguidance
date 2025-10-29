import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
      <h1 className="text-4xl md:text-6xl font-bold text-blue-700 mb-4">
        Discover Your Perfect Career Path
      </h1>
      <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-2xl">
        Explore different career options, learn about exams, scholarships, and guidance tailored to your academic level.
      </p>
      <Link
        to="/careers"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all"
      >
        Get Started
      </Link>
    </div>
  );
};

export default Home;
