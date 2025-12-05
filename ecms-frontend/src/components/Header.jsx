import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header
      style={{
        padding: "1rem",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between"
      }}
    >
      <div>
        <strong>E-CMS</strong> – ARITED
      </div>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/">Accueil</Link>
        <Link to="/news">Actualités</Link>
        <Link to="/projects">Projets</Link>
        <Link to="/events">Événements</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/admin/login">Admin</Link>
      </nav>
    </header>
  );
}
