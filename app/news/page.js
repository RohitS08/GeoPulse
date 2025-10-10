"use client";

import { useEffect, useState } from "react";

export default function NewsPage() {
  const [city, setCity] = useState("");
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [manualCity, setManualCity] = useState("");

  const fetchNews = async (cityName) => {
    try {
      const newsRes = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: cityName }),
      });

      const newsData = await newsRes.json();
      const sortedNews = (newsData.articles || []).sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setNews(sortedNews);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch news");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchLocationAndNews = async () => {
      try {
        if (!navigator.geolocation) {
          setError("Geolocation not supported. Using fallback...");
          // Fallback to IP-based location
          const ipRes = await fetch("https://ipapi.co/json/");
          const ipData = await ipRes.json();
          const cityName = ipData.city || "Unknown";
          setCity(cityName);
          fetchNews(cityName);
          return;
        }

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;

            // Reverse geocode
            const geoRes = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            );
            const geoData = await geoRes.json();
            const cityName =
              geoData.address.city ||
              geoData.address.town ||
              geoData.address.village ||
              geoData.address.county ||
              "Unknown";

            setCity(cityName);
            fetchNews(cityName);
          },
          async (err) => {
            console.warn(err);
            setError(
              "Location access denied or unavailable. Please enter your city."
            );
            setLoading(false);
          }
        );
      } catch (err) {
        console.error(err);
        setError("Something went wrong");
        setLoading(false);
      }
    };

    fetchLocationAndNews();
  }, []);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualCity) return;
    setCity(manualCity);
    setLoading(true);
    setError("");
    fetchNews(manualCity);
  };

  return (
    <div className="pt-20 max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
        Local News {city ? `- ${city}` : ""}
      </h1>

      {loading && <p className="text-center text-gray-500">Loading news...</p>}
      {error && <p className="text-center text-red-500 mb-4">{error}</p>}

      {!loading && error && (
        <form
          onSubmit={handleManualSubmit}
          className="flex justify-center mb-6 gap-2"
        >
          <input
            type="text"
            value={manualCity}
            onChange={(e) => setManualCity(e.target.value)}
            placeholder="Enter your city"
            className="border border-gray-300 rounded px-3 py-2"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      )}

      {!loading && !error && news.length === 0 && (
        <p className="text-center text-gray-500">No news found for your location.</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((article, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition flex flex-col overflow-hidden"
          >
            {article.thumbnail && (
              <img
                src={article.thumbnail}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6 flex flex-col flex-1">
              <h2 className="text-lg font-semibold mb-2">{article.title}</h2>
              <p className="text-gray-600 mb-4">
                {article.source.name} - {new Date(article.date).toLocaleDateString()}
              </p>
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto text-blue-600 hover:underline font-medium"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
