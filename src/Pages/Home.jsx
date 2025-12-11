import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import NewsItem from "../Components/NewsItem";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [currentPage, setCurrentPage] = useState(1); // this WILL be used
  const pageSize = 30;

  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "all";
  const lang = searchParams.get("lang") || "hi";

  const fetchNews = useCallback(
    async (pageNum = 1, append = false) => {
      try {
        if (pageNum === 1) setLoading(true);
        else setLoadingMore(true);

        const response = await fetch(
          `https://newsapi.org/v2/everything?q=${q}&language=${lang}&pageSize=${pageSize}&page=${pageNum}&sortBy=publishedAt&apiKey=de96c360e5a24c12b31e8a419401c690`
        );

        const data = await response.json();
        const safeResults = Array.isArray(data.articles) ? data.articles : [];

        if (append) {
          setArticles((prev) => [...prev, ...safeResults]);
        } else {
          setArticles(safeResults);
        }
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [q, lang]
  );

  // load first page when filters change
  useEffect(() => {
    setCurrentPage(1);
    fetchNews(1, false);
  }, [q, lang, fetchNews]);

  // Infinite scroll
  useEffect(() => {
    function onScroll() {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
      ) {
        if (!loadingMore) {
          const nextPage = currentPage + 1;
          setCurrentPage(nextPage);
          fetchNews(nextPage, true);
        }
      }
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [loadingMore, currentPage, fetchNews]);

  return (
    <div className="container mt-4">

      <h4 className="background text-light text-center py-2 rounded">
        {q.toUpperCase()} NEWS ({lang.toUpperCase()})
      </h4>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-dark"></div>
        </div>
      )}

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

      {loadingMore && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary"></div>
          <p>Loading more...</p>
        </div>
      )}
    </div>
  );
}
