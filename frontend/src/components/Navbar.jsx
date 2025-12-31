import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/auth.store";
import { clearTokens } from "../utils/storage";
import "./Navbar.css";

export default function Navbar() {
  const logoutStore = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearTokens();
    logoutStore();
    navigate("/login");  
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/admin/users" className="nav-link">
          Dashboard
        </Link>

        <Link to="/profile" className="nav-link">
          My Profile
        </Link>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}
