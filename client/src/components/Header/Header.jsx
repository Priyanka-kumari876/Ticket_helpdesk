import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Header.module.css";

export default function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>Helpdesk</div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span>Hi, {user?.name}</span>
        <button className={styles.logout} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
