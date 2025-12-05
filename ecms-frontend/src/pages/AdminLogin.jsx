import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Met à jour l'état quand on tape dans un input
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    // Sécurité : champs vides
    if (!form.email || !form.password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    try {
      const { data } = await axiosClient.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      // Enregistrer le token JWT
      localStorage.setItem("ecms_token", data.token);

      // Optionnel : stocker l'utilisateur
      // localStorage.setItem("ecms_user", JSON.stringify(data.user));

      // Redirection vers le dashboard admin
      navigate("/admin");
    } catch (error) {
      const message =
        error?.response?.data?.message || "Identifiants invalides";
      setError(message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin – Connexion</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: "300px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={{ width: "100%", padding: "6px" }}
            placeholder="admin@ecms.com"
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            style={{ width: "100%", padding: "6px" }}
            placeholder="Votre mot de passe"
          />
        </div>

        {error && (
          <p style={{ color: "red", marginBottom: "10px" }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          style={{ padding: "8px 15px", cursor: "pointer" }}
        >
          Se connecter
        </button>
      </form>
    </div>
  );
}
