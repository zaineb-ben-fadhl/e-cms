import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: ""
  });
   const loadEvents = () => {
    axiosClient
      .get("/events")
      .then((res) => setEvents(res.data))
      .catch(console.error);
  };

  useEffect(() => {
  loadEvents();
  }, []);

 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosClient.post("/events", form);
      alert("Événement ajouté !");
      setForm({
        title: "",
        description: "",
        location: "",
        startDate: "",
        endDate: ""
      });
      loadEvents();
    } catch (err) {
      console.error(err);
      alert("Erreur ajout événement (token manquant ?)");
    }
  };

  const isAdmin = !!localStorage.getItem("ecms_token");

  return (
    <div>
      <h1>Événements</h1>

      {isAdmin && (
        <>
          <h2>Ajouter un événement</h2>
          <form onSubmit={handleSubmit} style={{ maxWidth: "300px" }}>
            <input
              name="title"
              placeholder="Titre"
              value={form.title}
              onChange={handleChange}
              style={{ width: "100%", marginBottom: 8 }}
            />
            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              style={{ width: "100%", marginBottom: 8 }}
            />
            <input
              name="location"
              placeholder="Lieu"
              value={form.location}
              onChange={handleChange}
              style={{ width: "100%", marginBottom: 8 }}
            />

            <label>Date début :</label>
            <input
              type="datetime-local"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              style={{ width: "100%", marginBottom: 8 }}
            />

            <label>Date fin :</label>
            <input
              type="datetime-local"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              style={{ width: "100%", marginBottom: 8 }}
            />

            <button type="submit">Ajouter</button>
          </form>
        </>
      )}

      <hr />

      {events.map((e) => (
        <div key={e._id} style={{ marginBottom: "1rem" }}>
          <h2>{e.title}</h2>
          <p>{e.description}</p>
          <p><strong>Lieu :</strong> {e.location}</p>
          <p><strong>Début :</strong> {new Date(e.startDate).toLocaleString()}</p>
          {e.endDate && (
            <p><strong>Fin :</strong> {new Date(e.endDate).toLocaleString()}</p>
          )}
        </div>
      ))}
    </div>
  );
}
