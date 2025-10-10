"use client";

import { useEffect, useState } from "react";

export default function NewsPage() {
    const [city, setCity] = useState("");
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLocationAndNews = async () => {
            try {
                if (!navigator.geolocation) {
                    setError("Geolocation is not supported by your browser");
                    setLoading(false);
                    return;
                }

                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const { latitude, longitude } = position.coords;

                        // Reverse Geocode using OpenStreetMap Nominatim
                        const geoRes = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                        );
                        const geoData = await geoRes.json();
                        const cityName =
                            geoData.address.city ||
                            geoData.address.town ||
                            geoData.address.village ||
                            geoData.address.county;

                        setCity(cityName);

                        // Fetch news from backend API
                        const newsRes = await fetch("/api/news", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ location: cityName }),
                        });

                        const newsData = await newsRes.json();
                        const sortedNews = (newsData.articles || []).sort(
                            (a, b) => new Date(b.date) - new Date(a.date)
                        );
                        setNews(newsData.articles || []);
                        setLoading(false);
                    },
                    (err) => {
                        console.error(err);
                        setError("Failed to get your location");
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

    return (
        <div className="pt-20 max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Local News {city ? `- ${city}` : ""}
            </h1>

            {loading && <p className="text-center text-gray-500">Loading news...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}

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
