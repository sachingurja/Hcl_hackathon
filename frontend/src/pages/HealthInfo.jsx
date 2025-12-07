import React from "react";

export default function HealthInfo() {
  const topics = [
    {
      title: "Preventive Health Checkups",
      desc: "Identify health risks early and stay ahead with regular screenings and assessments."
    },
    {
      title: "Chronic Disease Management",
      desc: "Track conditions like diabetes, hypertension, and heart disease with personalized care plans."
    },
    {
      title: "Nutrition & Healthy Eating",
      desc: "Build healthy eating habits with balanced diets, hydration tips, and daily nutrition guidance."
    },
    {
      title: "Mental Wellness",
      desc: "Manage stress, anxiety, and burnout with mindfulness, meditation, and emotional balance."
    },
    {
      title: "Fitness & Activity Tracking",
      desc: "Stay active with daily goals, simple workout routines, and body movement reminders."
    },
    {
      title: "Immunization Awareness",
      desc: "Stay informed about essential vaccines and get timely vaccination reminders."
    },
    {
      title: "Heart Health Tips",
      desc: "Learn lifestyle habits that support a healthy heart and reduce long-term cardiac risks."
    },
    {
      title: "Sleep & Rest Management",
      desc: "Improve your daily energy and focus by building consistent, high-quality sleep habits."
    },
    {
      title: "Women’s Health & Wellness",
      desc: "Guidance on hormonal balance, menstrual health, nutrition, and overall well-being."
    }
  ];

  return (
    <div className="py-12 bg-gray-100">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Health & Wellness Topics
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {topics.map((topic, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              {topic.title}
            </h3>
            <p className="text-gray-700">{topic.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}