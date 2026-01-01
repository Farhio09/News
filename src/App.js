import React, { useState, useEffect } from "react";
import "./App.css";

const API_KEY = "b6acb22056f84ff1b5471a4c887456e3"; //  your NewsAPI
const BASE_URL = "https://newsapi.org/v2/top-headlines?country=us";

function App() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNews(); 
  }, [category]);

  const fetchNews = async (query) => {
    setLoading(true);
    setError("");
    try {
      const url = query
        ? `https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`
        : `${BASE_URL}${category ? `&category=${category}` : ""}&apiKey=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.status !== "ok") throw new Error(data.message || "Error fetching news");
      setArticles(data.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchNews(searchTerm);
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
  };

  return (
    <div className="app">
      <header>
        <h1>Daily News</h1>
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search news..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <div className="categories">
          {["", "business", "technology", "sports", "entertainment", "health"].map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={category === cat ? "active" : ""}
            >
              {cat === "" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </header>

      {loading && <p className="status">Loading news...</p>}
      {error && <p className="status error">❌ {error}</p>}

      <div className="news-grid">
        {!loading && !error && articles.length === 0 && <p>No articles found.</p>}
        {articles.map((article, i) => (
          <div className="news-card" key={i}>
            {article.urlToImage && <img src={article.urlToImage} alt={article.title} />}
            <div className="news-content">
              <h3>{article.title}</h3>
              <p>{article.description || "No description available."}</p>
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
