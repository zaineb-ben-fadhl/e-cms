import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function NewsList() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    axiosClient
      .get("/news")
      .then((res) => setNews(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>Actualités</h1>
      {news.map((n) => (
        <article key={n._id} style={{ marginBottom: "1rem" }}>
          <h2>{n.title}</h2>
          <p>{n.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
