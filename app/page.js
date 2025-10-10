import { FaMapMarkerAlt, FaClock, FaRobot } from "react-icons/fa";

export default function HomePage() {
  const features = [
    {
      icon: <FaMapMarkerAlt size={28} className="text-blue-600 mb-4" />,
      title: "Smart Geo Detection",
      desc: "Automatically curates news from your area using intelligent geolocation services.",
      gradient: "from-blue-100 to-blue-200",
    },
    {
      icon: <FaClock size={28} className="text-purple-600 mb-4" />,
      title: "Real-time Updates",
      desc: "Stay informed with live updates and breaking news relevant to your city.",
      gradient: "from-purple-100 to-purple-200",
    },
    {
      icon: <FaRobot size={28} className="text-green-600 mb-4" />,
      title: "AI-Powered Sorting",
      desc: "AI organizes your feed by importance, sentiment, and local engagement.",
      gradient: "from-green-100 to-green-200",
    },
  ]



  return (
    <div className="flex flex-col items-center text-center px-6 bg-gradient-to-b from-blue-50 via-blue-100 to-white">

      {/* Hero Section */}
      <section className="relative w-full max-w-5xl mt-24 flex flex-col items-center text-center py-16 px-4 rounded-3xl shadow-xl bg-gradient-to-r from-blue-200 to-blue-300">
        {/* Light abstract background for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200 opacity-50 -z-10 rounded-3xl"></div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6 animate-fadeIn">
          Your City. Your News. Your Pulse.
        </h1>
        <p className="text-gray-800 text-lg md:text-xl max-w-2xl mb-10 animate-fadeIn delay-200">
          GeoPulse delivers <span className="font-semibold text-blue-700">hyperlocal, real-time news</span> tailored for your city and neighborhood — stay informed, stay ahead.
        </p>
        <div className="flex gap-4 justify-center animate-fadeIn delay-400">
          <a
            href="/news"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Explore News
          </a>
          <a
            href="#how-it-works"
            className="border border-blue-400 px-6 py-3 rounded-full text-blue-700 hover:bg-blue-100 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-5xl mt-32 grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className={`relative rounded-3xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 bg-gradient-to-br ${f.gradient}`}
          >
            {f.icon}
            <h3 className="text-xl font-semibold mb-2 text-gray-900">{f.title}</h3>
            <p className="text-gray-700">{f.desc}</p>
          </div>
        ))}
      </section>


      {/* How It Works Section */}
      <section id="how-it-works" className="mt-32 max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900">
          How GeoPulse Works
        </h2>
        <p className="text-gray-900 mb-10 text-lg">
          GeoPulse leverages smart location analytics and AI-driven curation to deliver news most relevant to your surroundings. Just allow location access and experience the future of local journalism.
        </p>
        <a
          href="/news"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Start Reading Local News
        </a>
      </section>


      {/* Footer */}
      <footer id="contact" className="mt-32 mb-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} GeoPulse. All rights reserved.
      </footer>
    </div>
  );
}
