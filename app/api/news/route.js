import axios from "axios";

export async function POST(req) {
  try {
    const { location } = await req.json();

    if (!location) {
      return new Response(
        JSON.stringify({ error: "Location is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const SERPAPI_KEY = process.env.SERPAPI_KEY;

    const response = await axios.get("https://serpapi.com/search.json", {
      params: {
        engine: "google_news",
        q: location,        // Search query
        gl: "in",           // Optional: country code
        hl: "en",           // Optional: language
        api_key: SERPAPI_KEY,
      },
    });

    return new Response(
      JSON.stringify({ articles: response.data.news_results || [] }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error(err.response?.data || err.message);
    return new Response(
      JSON.stringify({ error: "Failed to fetch news" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
