import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Home() {
  const [news, setNews] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const newsRes = await axiosClient.get("/news");
      const projRes = await axiosClient.get("/projects");
      setNews(newsRes.data.slice(0, 3));
      setProjects(projRes.data.slice(0, 3));
    };
    fetchData().catch(console.error);
  }, []);

  return (
    <div>
      <h1>E-CMS – Défi national ARITED</h1>
      <p>
        Plateforme centrale pour la diffusion d'informations, la transparence des
        projets et l'engagement des visiteurs.
      </p>

      <section>
        <h2>Dernières actualités</h2>
        {news.map((n) => (
          <div key={n._id}>
            <h3>{n.title}</h3>
            <p>{n.excerpt}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Projets</h2>
        {projects.map((p) => (
          <div key={p._id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p>Budget : {p.budget} FCFA</p>
          </div>
        ))}
      </section>
    </div>
  );
}
