"use client";

import { FaMapMarkerAlt, FaClock, FaRobot, FaNewspaper } from "react-icons/fa";

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <FaMapMarkerAlt size={32} className="text-blue-600 mb-4" />,
      title: "Smart Geo Detection",
      desc: "GeoPulse automatically detects your location using your device's coordinates, ensuring you get hyperlocal news tailored to your area.",
      gradient: "from-blue-100 to-blue-200",
    },
    {
      icon: <FaClock size={32} className="text-purple-600 mb-4" />,
      title: "Real-Time Updates",
      desc: "Receive live news updates and breaking stories as they happen in your city, so you’re always ahead.",
      gradient: "from-purple-100 to-purple-200",
    },
    {
      icon: <FaRobot size={32} className="text-green-600 mb-4" />,
      title: "AI-Powered Sorting",
      desc: "Our AI curates news based on importance, sentiment, and local engagement, filtering out noise and highlighting what matters.",
      gradient: "from-green-100 to-green-200",
    },
    {
      icon: <FaNewspaper size={32} className="text-orange-600 mb-4" />,
      title: "Clean & Accessible Feed",
      desc: "All curated news is presented in a clean, easy-to-read feed with thumbnails, sources, and timestamps for quick scanning.",
      gradient: "from-orange-100 to-orange-200",
    },
  ];

  return (
    <div className="flex flex-col items-center text-center px-6 bg-gradient-to-b from-blue-50 via-blue-100 to-white py-16">
      {/* Hero Section */}
      <section className="max-w-4xl mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
          How GeoPulse Works
        </h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Understand the smart technology behind GeoPulse. From detecting your location to delivering real-time, AI-curated news — here’s how we keep you informed.
        </p>
      </section>

      {/* Steps Section */}
      <section className="max-w-5xl grid md:grid-cols-2 gap-8 w-full">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`relative rounded-3xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 bg-gradient-to-br ${step.gradient}`}
          >
            {step.icon}
            <h3 className="text-xl font-semibold mb-2 text-gray-900">{step.title}</h3>
            <p className="text-gray-700">{step.desc}</p>
          </div>
        ))}
      </section>

      {/* Optional CTA */}
      <section className="mt-16">
        <a
          href="/news"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Start Reading Local News
        </a>
      </section>

      {/* Footer */}
      <footer className="mt-32 mb-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} GeoPulse. All rights reserved.
      </footer>
    </div>
  );
}
