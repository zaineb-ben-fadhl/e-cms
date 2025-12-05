import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("ecms_token");
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard Admin</h1>
      <button onClick={logout}>Se déconnecter</button>
      <ul>
        <li>
          <Link to="/admin/pages">Gérer les pages</Link>
        </li>
        {/* Tu peux ajouter /admin/news, /admin/projects, etc. */}
      </ul>
    </div>
  );
}
