import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function AdminPages() {
  const [pages, setPages] = useState([]);
  const [form, setForm] = useState({
    siteId: "default",
    title: "",
    slug: "",
    content: "",
    status: "published"
  });

  const fetchPages = () => {
    axiosClient
      .get("/pages")
      .then((res) => setPages(res.data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/pages", form);
      setForm({
        siteId: "default",
        title: "",
        slug: "",
        content: "",
        status: "published"
      });
      fetchPages();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la création");
    }
  };

  return (
    <div>
      <h1>Gestion des pages</h1>

      <h2>Créer une nouvelle page</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
        <div>
          <label>Titre</label>
          <input name="title" value={form.title} onChange={handleChange} />
        </div>
        <div>
          <label>Slug</label>
          <input name="slug" value={form.slug} onChange={handleChange} />
        </div>
        <div>
          <label>Contenu</label>
          <textarea
            name="content"
            rows={5}
            value={form.content}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Créer</button>
      </form>

      <h2>Pages existantes</h2>
      {pages.map((p) => (
        <div key={p._id} style={{ border: "1px solid #ddd", margin: "0.5rem", padding: "0.5rem" }}>
          <strong>{p.title}</strong> ({p.slug})
        </div>
      ))}
    </div>
  );
}
