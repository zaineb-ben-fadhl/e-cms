import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
    status: "En cours",
    progress: 0,
  });

  // Charger les projets existants
  useEffect(() => {
    axiosClient.get("/projects").then((res) => setProjects(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/projects", form);
      alert("Projet ajouté !");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Erreur ajout projet");
    }
  };

  return (
    <div>
      <h1>Panneau Admin – Projets</h1>

      <h2>Ajouter un projet</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <input name="title" placeholder="Titre" onChange={handleChange} />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <input
          name="budget"
          placeholder="Budget"
          type="number"
          onChange={handleChange}
        />
        <input
          name="status"
          placeholder="Statut"
          onChange={handleChange}
        />
        <input
          name="progress"
          type="number"
          placeholder="Progress (%)"
          onChange={handleChange}
        />

        <button type="submit">Ajouter</button>
      </form>

      <h2>Liste des projets</h2>
      {projects.map((p) => (
        <div key={p._id} style={{ margin: "1rem 0" }}>
          <strong>{p.title}</strong> – {p.progress}% – {p.status}
        </div>
      ))}
    </div>
  );
}
