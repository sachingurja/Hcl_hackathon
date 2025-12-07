// src/pages/Home.jsx
import React from "react";

const Home = () => {
  const topics = [
    {
      title: "COVID-19 Updates",
      text: "Stay updated on COVID-19 guidelines, vaccination schedules, and preventive measures designed to keep you and your community safe.",
    },
    {
      title: "Seasonal Flu Prevention",
      text: "Learn practical steps to protect yourself during the flu season, including vaccination guidance and home-care strategies.",
    },
    {
      title: "Mental Health Awareness",
      text: "Discover mental wellness tips, stress-management techniques, and professional support resources for maintaining good emotional health.",
    },
  ];

  return (
    <section id="topics" className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">
        Latest Health Information
      </h2>

      {topics.map((item) => (
        <div
          key={item.title}
          className="bg-white border border-gray-200 rounded-md p-5 flex flex-col md:flex-row md:items-center md:justify-between"
        >
          <div className="md:max-w-3xl">
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              {item.text}
            </p>
          </div>

          <button className="mt-4 md:mt-0 bg-blue-600 text-white text-sm px-4 py-2 rounded">
            Read More
          </button>
        </div>
      ))}
    </section>
  );
};

export default Home;
