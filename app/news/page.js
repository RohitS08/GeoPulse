"use client";

import { useEffect, useState } from "react";

export default function NewsPage() {
  const [city, setCity] = useState("");
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [manualCity, setManualCity] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchNews = async (cityName) => {
    setLoading(true);
    setError(""); 
    
    try {
      const newsRes = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: cityName }),
      });

      const newsData = await newsRes.json();

      let allArticles = [];

      // Flatten nested stories
      if (newsData.articles && Array.isArray(newsData.articles)) {
        newsData.articles.forEach((item) => {
          if (item.stories && Array.isArray(item.stories)) {
            allArticles.push(...item.stories);
          } else {
            allArticles.push(item);
          }
        });
      }

      const validArticles = allArticles.filter(
        (article) => article.title && article.date
      );

      const sortedNews = validArticles.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      setNews(sortedNews);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch news. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Check if Geolocation is supported
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false); // Stop loading -> Show Form
      return;
    }

    // 2. Try GPS Geolocation Only (No IP Fallback)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const geoData = await geoRes.json();

          const cityName =
            geoData.address.city ||
            geoData.address.town ||
            geoData.address.suburb || 
            geoData.address.village ||
            "";

          if (cityName) {
            setCity(cityName);
            fetchNews(cityName);
          } else {
            throw new Error("City not found");
          }
        } catch (err) {
          console.error("Reverse geocoding failed:", err);
          setError("Could not pinpoint your city. Please enter it manually.");
          setLoading(false); 
        }
      },
      (err) => {
        // GPS Failed? Stop immediately and ask user.
        console.warn(`Geolocation Error (${err.code}): ${err.message}`);
        setError("Location access denied or unavailable. Please enter your city.");
        setLoading(false); 
      },
      {
        enableHighAccuracy: false,
        timeout: 8000, 
        maximumAge: 60000 
      }
    );
  }, []);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualCity) return;
    setCity(manualCity);
    setIsEditing(false);
    fetchNews(manualCity);
  };

  // Pagination Logic
  const totalPages = Math.ceil(news.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNews = news.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-20 max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center">
          Local News {city ? `— ${city}` : ""}
        </h1>

        {/* Edit Button */}
        {!isEditing && city && !loading && (
          <button 
            onClick={() => setIsEditing(true)}
            className="text-sm text-blue-600 hover:underline mt-2"
          >
            Wrong location? Change here
          </button>
        )}

        {/* Manual Input Form */}
        {(!loading && (!city || error || isEditing)) && (
          <div className="w-full max-w-md mt-4">
             {error && <p className="text-red-500 text-center text-sm mb-2">{error}</p>}
             
             <form
              onSubmit={handleManualSubmit}
              className="flex gap-2 w-full"
            >
              <input
                type="text"
                value={manualCity}
                onChange={(e) => setManualCity(e.target.value)}
                placeholder="Enter your city (e.g. Vasai)"
                className="border border-gray-300 rounded px-3 py-2 flex-1 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition shadow-sm"
              >
                Search
              </button>
              {isEditing && (
                 <button 
                   type="button"
                   onClick={() => setIsEditing(false)}
                   className="text-gray-500 hover:text-gray-700 px-2"
                 >
                   Cancel
                 </button>
              )}
            </form>
          </div>
        )}
      </div>

      {loading && <p className="text-center text-gray-500">Detecting location and fetching news...</p>}
      
      {!loading && !error && news.length === 0 && city && (
        <p className="text-center text-gray-500">No news found for {city}.</p>
      )}

      {/* News Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentNews.map((article, idx) => (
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
              <h2 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h2>
              <p className="text-gray-600 text-sm mb-4">
                {article.source?.name || "Unknown Source"} •{" "}
                {article.date ? new Date(article.date).toLocaleDateString() : "Recent"}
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

      {/* RESTORED: Numbered Pagination */}
      {news.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-2 mt-10 flex-wrap">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Previous
          </button>

          {/* Page Numbers */}
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => handlePageChange(idx + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === idx + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}