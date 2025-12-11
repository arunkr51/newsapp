import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import NewsItem from "../Components/NewsItem";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false); // for bottom spinner
  const [page, setPage] = useState(1);

  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "all";
  const lang = searchParams.get("lang") || "hi";

  const pageSize = 20; // LOAD 20 ITEMS PER REQUEST

  // Fetch news based on page number
  const fetchNews = useCallback(
    async (pageNum = 1, append = false) => {
      try {
        if (pageNum === 1) setLoading(true);
        else setLoadingMore(true);

        const response = await fetch(
          `https://newsapi.org/v2/everything?q=${q}&language=${lang}&sortBy=publishedAt&apiKey=de96c360e5a24c12b31e8a419401c690`
        );

        const data = await response.json();

        const safeResults = Array.isArray(data.articles) ? data.articles : [];

        if (append) {
          setArticles((prev) => [...prev, ...safeResults]);
        } else {
          setArticles(safeResults);
        }
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [q, lang]
  );

  // Load first page when q or lang changes
  useEffect(() => {
    setPage(1);
    fetchNews(1, false);
  }, [q, lang, fetchNews]);

  // Infinite scroll logic
  useEffect(() => {
    function handleScroll() {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
      ) {
        if (!loadingMore) {
          setPage((prev) => {
            const nextPage = prev + 1;
            fetchNews(nextPage, true);
            return nextPage;
          });
        }
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadingMore, fetchNews]);

  return (
    <div className="container mt-4">

      <h4 className="background text-light text-center py-2 rounded">
        {q.toUpperCase()} NEWS ({lang.toUpperCase()})
      </h4>

      {/* Initial Loading Spinner */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-dark"></div>
        </div>
      )}

      {/* No Results */}
      {!loading && articles.length === 0 && (
        <h5 className="text-center py-5 text-muted">
          No news found.
        </h5>
      )}

      <div className="row g-4 mt-2">
        {articles.map((item, idx) => (
          <NewsItem
            key={idx}
            title={item.title}
            description={item.description}
            url={item.url}
            pic={item.urlToImage}
            source={item.source?.name}
            date={item.publishedAt}
          />
        ))}
      </div>

      {/* Bottom Loading Spinner (for next 20 items) */}
      {loadingMore && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary"></div>
          <p>Loading more...</p>
        </div>
      )}
    </div>
  );
}
